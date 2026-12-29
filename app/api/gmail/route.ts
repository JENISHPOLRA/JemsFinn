
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { categoryFromKeywords } from "@/lib/services/categorize";

const USER_ID = process.env.GMAIL_USER_ID!;
const BANK_NAME = process.env.GMAIL_BANK_NAME || "HDFC Bank";

/** Every transaction, for the monthly tabs in Google Sheets. */
export async function GET(request: Request) {
  const secret = process.env.GMAIL_WEBHOOK_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized request" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key || !USER_ID) {
    return NextResponse.json({ error: "Server configuration is incomplete" }, { status: 500 });
  }

  const supabase = createClient(url, key);
  const transactions = [];

  // Supabase returns at most 1000 rows at a time
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from("transactions")
      .select("transaction_date, merchant, amount, type, payment_method, reference, source, status, notes, categories(name), payment_accounts(name)")
      .eq("user_id", USER_ID)
      .order("transaction_date", { ascending: false })
      .order("id")
      .range(from, from + 999);

    if (error) {
      console.error("Sheet export failed:", error.message);
      return NextResponse.json({ error: "Could not read transactions" }, { status: 500 });
    }

    transactions.push(...data);
    if (data.length < 1000) break;
  }

  return NextResponse.json({ transactions });
}

export async function POST(request: Request) {
  try {
    // 1. Verify the incoming webhook
    const authHeader = request.headers.get("authorization");
    const webhookSecret = process.env.GMAIL_WEBHOOK_SECRET;

    if (!webhookSecret || authHeader !== `Bearer ${webhookSecret}`) {
      return NextResponse.json(
        { error: "Unauthorized request" },
        { status: 401 }
      );
    }

    // 2. Initialize Supabase using the server-only secret key
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseKey || !USER_ID) {
      return NextResponse.json(
        { error: "Server configuration is incomplete" },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 3. Read incoming transaction
    const body = await request.json();

    const {
      emailId,
      date,
      merchant,
      amount,
      type,
      category,
      reference,
      status,
    } = body;

    if (
      !emailId ||
      !date ||
      !merchant ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !["Expense", "Credit"].includes(type)
    ) {
      return NextResponse.json(
        { error: "Invalid transaction data" },
        { status: 400 }
      );
    }

    const transactionDate = new Date(date);

    if (Number.isNaN(transactionDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid transaction date" },
        { status: 400 }
      );
    }

    const transactionType = type === "Credit" ? "income" : "expense";
    const transactionStatus = status === "CAPTURED" ? "confirmed" : "review";

    // 4. Check duplicate Gmail message ID
    const { data: existingEmail } = await supabase
      .from("transactions")
      .select("id")
      .eq("user_id", USER_ID)
      .eq("source", "gmail")
      .eq("external_id", emailId)
      .maybeSingle();

    if (existingEmail) {
      return NextResponse.json({
        success: true,
        duplicate: true,
        message: "Email already imported",
      });
    }

    // 5. Check duplicate UPI reference
    if (reference) {
      const { data: existingReference } = await supabase
        .from("transactions")
        .select("id")
        .eq("user_id", USER_ID)
        .eq("reference", String(reference))
        .maybeSingle();

      if (existingReference) {
        return NextResponse.json({
          success: true,
          duplicate: true,
          message: "UPI reference already imported",
        });
      }
    }

    // 6. Find the bank payment account
    const { data: account } = await supabase
      .from("payment_accounts")
      .select("id")
      .eq("user_id", USER_ID)
      .eq("bank_name", BANK_NAME)
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();

    // 7. Find the category: your past choice, then the script's value, then keywords
    let categoryId: string | null = null;

    if (transactionType === "expense") {
      const merchantName = String(merchant).trim();

      const { data: past } = await supabase
        .from("transactions")
        .select("category_id")
        .eq("user_id", USER_ID)
        .eq("type", "expense")
        .ilike("merchant", merchantName.replace(/[\\%_]/g, "\\$&"))
        .not("category_id", "is", null)
        .order("transaction_date", { ascending: false })
        .limit(1)
        .maybeSingle();

      const { data: categories } = await supabase
        .from("categories")
        .select("id, name")
        .eq("user_id", USER_ID)
        .eq("type", "expense");

      categoryId =
        past?.category_id ??
        categories?.find((c) => c.name === category)?.id ??
        categoryFromKeywords(merchantName, categories ?? []);
    }

    // 8. Save transaction to Supabase
    const { data: inserted, error } = await supabase
      .from("transactions")
      .insert({
        user_id: USER_ID,
        transaction_date: transactionDate.toISOString(),
        merchant: String(merchant).trim(),
        amount: Number(amount),
        type: transactionType,
        category_id: categoryId,
        payment_account_id: account?.id ?? null,
        payment_method: "UPI",
        bank: BANK_NAME,
        reference: reference ? String(reference) : null,
        source: "gmail",
        status: transactionStatus,
        external_id: String(emailId),
      })
      .select("id")
      .single();

    if (error) {
      console.error("Gmail transaction insert failed:", error.message);

      return NextResponse.json(
        { error: "Could not save transaction" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      duplicate: false,
      transactionId: inserted.id,
      message: "Transaction saved successfully",
    });
  } catch (error) {
    console.error("Gmail webhook error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
