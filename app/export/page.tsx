
"use client";

import ThemedSelect from "@/components/themed-select";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import {
  ArrowLeft,
  Download,
  RefreshCw,
  FileSpreadsheet,
} from "lucide-react";

interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category_id: string | null;
  payment_account_id: string | null;
  payment_method: string | null;
  bank: string | null;
  reference: string | null;
  source: string;
  status: string;
  notes: string | null;
}

interface Category {
  id: string;
  name: string;
}

interface PaymentAccount {
  id: string;
  name: string;
  bank_name: string | null;
}

export default function ExportPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [accounts, setAccounts] = useState<PaymentAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [transactionType, setTransactionType] = useState("all");

  async function loadExportData() {
    try {
      setError("");

      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const [transactionResult, categoryResult, accountResult] =
        await Promise.all([
          supabase
            .from("transactions")
            .select("*")
            .eq("user_id", user.id)
            .order("transaction_date", { ascending: false }),

          supabase
            .from("categories")
            .select("id, name")
            .eq("user_id", user.id),

          supabase
            .from("payment_accounts")
            .select("id, name, bank_name")
            .eq("user_id", user.id),
        ]);

      if (transactionResult.error) throw transactionResult.error;
      if (categoryResult.error) throw categoryResult.error;
      if (accountResult.error) throw accountResult.error;

      setTransactions(transactionResult.data ?? []);
      setCategories(categoryResult.data ?? []);
      setAccounts(accountResult.data ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load export data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadExportData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const filteredTransactions = transactions.filter((transaction) => {
    const transactionDate = transaction.transaction_date.slice(0, 10);

    const matchesStartDate =
      !startDate || transactionDate >= startDate;

    const matchesEndDate =
      !endDate || transactionDate <= endDate;

    const matchesType =
      transactionType === "all" ||
      transaction.type === transactionType;

    return (
      matchesStartDate &&
      matchesEndDate &&
      matchesType
    );
  });

  function escapeCSV(value: unknown) {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  }

  function downloadCSV(
    rows: string[][],
    fileName: string
  ) {
    if (rows.length <= 1) {
      setError("There is no data available for this export.");
      return;
    }

    const csvContent =
      "\uFEFF" +
      rows.map((row) => row.map(escapeCSV).join(",")).join("\r\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    setError("");
  }

  function exportTransactions(
    selectedTransactions: Transaction[],
    fileName: string
  ) {
    const categoryMap = new Map(
      categories.map((category) => [category.id, category.name])
    );

    const accountMap = new Map(
      accounts.map((account) => [
        account.id,
        `${account.name}${account.bank_name ? ` (${account.bank_name})` : ""}`,
      ])
    );

    const headers = [
      "Transaction ID",
      "Date",
      "Merchant / Description",
      "Type",
      "Amount",
      "Category",
      "Payment Account",
      "Payment Method",
      "Bank",
      "Reference",
      "Source",
      "Status",
      "Notes",
    ];

    const rows = selectedTransactions.map((transaction) => [
      transaction.id,
      new Date(transaction.transaction_date).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      }),
      transaction.merchant,
      transaction.type,
      String(transaction.amount),
      transaction.category_id
        ? categoryMap.get(transaction.category_id) || "Uncategorized"
        : "Uncategorized",
      transaction.payment_account_id
        ? accountMap.get(transaction.payment_account_id) || "Unknown"
        : "Not specified",
      transaction.payment_method || "",
      transaction.bank || "",
      transaction.reference || "",
      transaction.source,
      transaction.status,
      transaction.notes || "",
    ]);

    downloadCSV([headers, ...rows], fileName);
  }

  function exportCategories() {
    const headers = ["Category ID", "Category Name", "Type", "Color", "Icon"];

    const rows = categories.map((category) => {
      const fullCategory = category as Category & {
        type?: string;
        color?: string | null;
        icon?: string | null;
      };

      return [
        fullCategory.id,
        fullCategory.name,
        fullCategory.type || "",
        fullCategory.color || "",
        fullCategory.icon || "",
      ];
    });

    downloadCSV([headers, ...rows], "polarbear-categories.csv");
  }

  function exportAccounts() {
    const headers = [
      "Account ID",
      "Account Name",
      "Bank",
      "Account Type",
      "Opening Balance",
      "Active",
    ];

    // Fetch the full account records for export.
    void fetchAndExportAccounts(headers);
  }

  async function fetchAndExportAccounts(headers: string[]) {
    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const { data, error: fetchError } = await supabase
        .from("payment_accounts")
        .select("*")
        .eq("user_id", user.id);

      if (fetchError) throw fetchError;

      const rows = (data ?? []).map((account) => [
        account.id,
        account.name,
        account.bank_name || "",
        account.account_type || "",
        account.opening_balance === null
          ? ""
          : String(account.opening_balance),
        account.is_active ? "Yes" : "No",
      ]);

      downloadCSV([headers, ...rows], "polarbear-payment-accounts.csv");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to export accounts."
      );
    }
  }

  const confirmedCount = filteredTransactions.filter(
    (transaction) => transaction.status === "confirmed"
  ).length;

  const reviewCount = filteredTransactions.filter(
    (transaction) => transaction.status === "review"
  ).length;

  return (
    <main className="min-h-screen bg-[#F7F9FC] p-5 md:p-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
            >
              <ArrowLeft size={16} />
              Back to Overview
            </Link>

            <h1 className="text-2xl font-bold text-[#172B4D]">
              Export Data
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Download your financial records for backup and analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void loadExportData();
            }}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-gray-500">
            Loading your financial data...
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
              <div className="mb-6">
                <h2 className="font-semibold text-gray-900">
                  Transaction Export
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Select the records you want to download.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    max={endDate || undefined}
                    onChange={(event) => setStartDate(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(event) => setEndDate(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Transaction Type
                  </label>
                  <ThemedSelect
                    value={transactionType}
                    onChange={(event) =>
                      setTransactionType(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-500"
                  >
                    <option value="all">All Transactions</option>
                    <option value="income">Income Only</option>
                    <option value="expense">Expenses Only</option>
                  </ThemedSelect>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">
                    Matching Transactions
                  </p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {filteredTransactions.length}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-4">
                  <p className="text-xs text-green-700">
                    Confirmed
                  </p>
                  <p className="mt-1 text-xl font-bold text-green-700">
                    {confirmedCount}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 p-4">
                  <p className="text-xs text-amber-700">
                    Needs Review
                  </p>
                  <p className="mt-1 text-xl font-bold text-amber-700">
                    {reviewCount}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    exportTransactions(
                      filteredTransactions,
                      "polarbear-transactions.csv"
                    )
                  }
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Download size={17} />
                  Export Selected Transactions
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStartDate("");
                    setEndDate("");
                    setTransactionType("all");
                  }}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Clear Filters
                </button>
              </div>

              <p className="mt-3 text-xs text-gray-400">
                Exports include both confirmed and review transactions.
                Date filters use the transaction date.
              </p>
            </section>

            <section>
              <h2 className="mb-4 font-semibold text-gray-900">
                Other Data Exports
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-gray-100 bg-white p-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FileSpreadsheet size={21} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Categories
                      </h3>
                      <p className="text-xs text-gray-500">
                        {categories.length} categories
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={exportCategories}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Download size={16} />
                    Export Categories
                  </button>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-green-50 p-3 text-green-600">
                      <FileSpreadsheet size={21} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Payment Accounts
                      </h3>
                      <p className="text-xs text-gray-500">
                        {accounts.length} accounts
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={exportAccounts}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Download size={16} />
                    Export Accounts
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
