
import { createClient } from "@/lib/services/client";

export async function getDashboardData(selectedMonth?: string) {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("You must be logged in.");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  const { data: transactions, error: transactionsError } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("transaction_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (transactionsError) throw transactionsError;

  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("*")
    .eq("user_id", user.id)
    .order("name");

  if (categoriesError) throw categoriesError;

  const { data: accounts, error: accountsError } = await supabase
    .from("payment_accounts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at");

  if (accountsError) throw accountsError;

  const allTransactions = transactions ?? [];
  const allCategories = categories ?? [];
  const allAccounts = accounts ?? [];

  function getTransactionMonth(date: string) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return date.slice(0, 7);
    }

    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
    }).formatToParts(new Date(date));

    const year = parts.find((part) => part.type === "year")?.value;
    const month = parts.find((part) => part.type === "month")?.value;

    return `${year}-${month}`;
  }

  const now = new Date();

  const currentMonthParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(now);

  const currentYear = currentMonthParts.find(
    (part) => part.type === "year"
  )?.value;

  const currentMonthNumber = currentMonthParts.find(
    (part) => part.type === "month"
  )?.value;

  const currentMonth = `${currentYear}-${currentMonthNumber}`;
  const activeMonth = selectedMonth
    ? selectedMonth.slice(0, 7)
    : currentMonth;

  const monthStart = `${activeMonth}-01`;

  const [monthlyBalanceResult, finalizedBalancesResult] = await Promise.all([
    supabase
      .from("monthly_balances")
      .select("opening_balance, monthly_saving, finalized_at")
      .eq("user_id", user.id)
      .eq("month_start", monthStart)
      .maybeSingle(),

    supabase
      .from("monthly_balances")
      .select("monthly_saving")
      .eq("user_id", user.id)
      .not("finalized_at", "is", null),
  ]);

  if (monthlyBalanceResult.error) throw monthlyBalanceResult.error;
  if (finalizedBalancesResult.error) throw finalizedBalancesResult.error;

  const confirmedTransactions = allTransactions.filter(
    (transaction) => transaction.status === "confirmed"
  );

  const monthlyTransactions = confirmedTransactions.filter(
    (transaction) =>
      getTransactionMonth(transaction.transaction_date) === activeMonth
  );

  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce(
      (total, transaction) => total + Number(transaction.amount || 0),
      0
    );

  const monthlyExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce(
      (total, transaction) => total + Number(transaction.amount || 0),
      0
    );

  const monthlyNetExpense = monthlyExpenses - monthlyIncome;

  const balanceRow = monthlyBalanceResult.data;

  const monthlyBalance = balanceRow
    ? Number(balanceRow.opening_balance)
    : null;

  const monthlyBalanceFinalizedAt = balanceRow?.finalized_at ?? null;

  const finalizedTotalSaving = (finalizedBalancesResult.data ?? []).reduce(
    (total, row) => total + Number(row.monthly_saving ?? 0),
    0
  );

  const categorySpending = allCategories
    .filter((category) => category.type === "expense")
    .map((category) => {
      const amount = monthlyTransactions
        .filter(
          (transaction) =>
            transaction.type === "expense" &&
            transaction.category_id === category.id
        )
        .reduce(
          (total, transaction) => total + Number(transaction.amount || 0),
          0
        );

      return {
        ...category,
        amount,
      };
    })
    .filter((category) => category.amount > 0);

  return {
    profile,
    transactions: allTransactions,
    categories: allCategories,
    accounts: allAccounts,
    monthlyBalance,
    monthlyBalanceFinalizedAt,
    finalizedTotalSaving,
    summary: {
      monthlyExpenses,
      monthlyIncome,
      monthlyNetExpense,
    },
    categorySpending,
    recentTransactions: allTransactions.slice(0, 5),
  };
}
