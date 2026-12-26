"use client";

import ThemedSelect from "@/components/themed-select";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import { Search, Plus, ArrowLeft, ArrowDownLeft, ArrowUpRight, RefreshCw, Wallet, TrendingUp, TrendingDown } from "lucide-react";

interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  transaction_date: string;
  payment_method: string | null;
  bank: string | null;
  status: string;
  category_id: string | null;
  notes: string | null;
}

interface Category {
  id: string;
  name: string;
  type: string;
}

import { useViewMonth } from "@/lib/month-store";

export default function TransactionsPage() {
  const supabase = createClient();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const month = useViewMonth();
  const [allMonths, setAllMonths] = useState(false);

  async function loadTransactions() {
    setLoading(true);
    setError("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError(authError?.message ?? "Please log in again.");
      setLoading(false);
      return;
    }

    const [transactionResult, categoryResult] = await Promise.all([
      supabase
        .from("transactions")
        .select("*")
        .eq("user_id", user.id)
        .order("transaction_date", { ascending: false })
        .order("created_at", { ascending: false }),

      supabase
        .from("categories")
        .select("id, name, type")
        .eq("user_id", user.id)
        .order("name"),
    ]);

    if (transactionResult.error) {
      setError(transactionResult.error.message);
    } else {
      setTransactions(transactionResult.data ?? []);
    }

    if (categoryResult.error) {
      setError(categoryResult.error.message);
    } else {
      setCategories(categoryResult.data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    async function fetchData() {
      await loadTransactions();
    }

    fetchData();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch = transaction.merchant
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "all" || transaction.type === typeFilter;

      const matchesMonth =
        allMonths ||
        !month ||
        new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })
          .format(new Date(transaction.transaction_date))
          .startsWith(month);

      return matchesSearch && matchesType && matchesMonth;
    });
  }, [transactions, search, typeFilter, month, allMonths]);

  // 10 rows per page
  const PAGE_SIZE = 10;
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [search, typeFilter, month, allMonths]);
  const pageCount = Math.max(1, Math.ceil(filteredTransactions.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = filteredTransactions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }).format(new Date(date));

  const getCategory = (categoryId: string | null) =>
    categories.find((category) => category.id === categoryId)?.name ??
    "Uncategorized";

  // saving a choice here also teaches the Gmail import for this merchant
  async function changeCategory(id: string, merchant: string, categoryId: string) {
    const name = categories.find((category) => category.id === categoryId)?.name;
    if (!window.confirm(`Set "${merchant}" to "${name}"? You cannot change it later.`)) return;

    const { error: updateError } = await supabase
      .from("transactions")
      .update({ category_id: categoryId })
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setTransactions((rows) =>
      rows.map((row) => (row.id === id ? { ...row, category_id: categoryId } : row))
    );
  }

  // Gmail entries marked "review" are not counted in totals until approved
  async function approve(id: string) {
    const { error: updateError } = await supabase
      .from("transactions")
      .update({ status: "confirmed" })
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setTransactions((rows) =>
      rows.map((row) => (row.id === id ? { ...row, status: "confirmed" } : row))
    );
  }

  const approveButton = (id: string, status: string) =>
    status === "review" && (
      <button
        type="button"
        onClick={() => approve(id)}
        className="mt-2 block rounded-lg bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[#15120a] hover:bg-[var(--accent-hover)]"
      >
        Approve
      </button>
    );

  const categoryPicker = (id: string, merchant: string, current: string | null) =>
    current ? (
      <span>{getCategory(current)}</span> // already chosen: locked
    ) : (
    <ThemedSelect
      aria-label={`Category for ${merchant}`}
      value={current ?? ""}
      onChange={(event) => changeCategory(id, merchant, event.target.value)}
      className="max-w-[180px] rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-2 py-1.5 text-xs text-[var(--text-primary)]"
    >
      <option value="" disabled>
        Choose category
      </option>
      {categories
        .filter((category) => category.type === "expense")
        .map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
    </ThemedSelect>
    );

  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const totalExpenses = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-6 text-[var(--foreground)] transition-colors sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={16} />
              Back to overview
            </Link>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Your finances
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Transactions
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              View and manage all your financial activity.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            <Plus size={17} />
            Add transaction
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-300/50 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Summary cards */}
        <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Total transactions
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--text-secondary)]">
                <Wallet size={19} />
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
              {transactions.length.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              All recorded transactions
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Filtered income
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <TrendingUp size={19} />
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-[var(--accent)] tabular-nums sm:text-3xl">
              {formatMoney(totalIncome)}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Income in current results
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:col-span-2 sm:p-6 xl:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Filtered expenses
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B77965]/10 text-[#B77965]">
                <TrendingDown size={19} />
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-[#B77965] tabular-nums sm:text-3xl">
              {formatMoney(totalExpenses)}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Expenses in current results
            </p>
          </div>
        </div>

        {/* Transactions panel */}
        <label className="flex items-center justify-end gap-2 text-sm text-[var(--text-secondary)]">
          <input type="checkbox" checked={allMonths} onChange={(e) => setAllMonths(e.target.checked)} />
          Show all months
        </label>

        <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">

          {/* Panel heading */}
          <div className="flex flex-col gap-4 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-base font-semibold">All transactions</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Your complete transaction history
              </p>
            </div>

            <button
              type="button"
              onClick={loadTransactions}
              disabled={loading}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {/* Search and filters */}
          <div className="flex flex-col gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:px-6">
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search transactions..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-11 pr-4 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
              />
            </div>

            <ThemedSelect
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="min-w-[150px] rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
            >
              <option value="all">All types</option>
              <option value="expense">Expenses</option>
              <option value="income">Income</option>
            </ThemedSelect>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[var(--surface-secondary)]/60 text-xs text-[var(--text-secondary)]">
                <tr>
                  <th className="px-6 py-4 font-semibold">Transaction</th>
                  <th className="px-4 py-4 font-semibold">Category</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Payment method</th>
                  <th className="px-6 py-4 text-right font-semibold">Amount</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center text-sm text-[var(--text-muted)]">
                      Loading transactions...
                    </td>
                  </tr>
                ) : filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center text-sm text-[var(--text-muted)]">
                      {search || typeFilter !== "all"
                        ? "No transactions match your search."
                        : "No transactions found yet."}
                    </td>
                  </tr>
                ) : (
                  pageRows.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-t border-[var(--border-soft)] transition hover:bg-[var(--surface-hover)]/60"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              transaction.type === "income"
                                ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                                : "bg-[#B77965]/10 text-[#B77965]"
                            }`}
                          >
                            {transaction.type === "income" ? (
                              <ArrowDownLeft size={18} />
                            ) : (
                              <ArrowUpRight size={18} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                              {transaction.merchant}
                            </p>
                        {approveButton(transaction.id, transaction.status)}
                            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {transaction.bank ?? "Manual entry"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                        {transaction.type === "expense"
                          ? categoryPicker(transaction.id, transaction.merchant, transaction.category_id)
                          : getCategory(transaction.category_id)}
                      </td>

                      <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                        {formatDate(transaction.transaction_date)}
                      </td>

                      <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                        {transaction.payment_method ?? "—"}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            transaction.type === "income"
                              ? "text-[var(--accent)]"
                              : "text-[var(--foreground)]"
                          }`}
                        >
                          {transaction.type === "income" ? "+" : "-"}
                          {formatMoney(Number(transaction.amount))}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile transaction cards */}
          <div className="divide-y divide-[var(--border-soft)] md:hidden">
            {loading ? (
              <div className="px-5 py-14 text-center text-sm text-[var(--text-muted)]">
                Loading transactions...
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div className="px-5 py-14 text-center text-sm text-[var(--text-muted)]">
                {search || typeFilter !== "all"
                  ? "No transactions match your search."
                  : "No transactions found yet."}
              </div>
            ) : (
              pageRows.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between gap-3 px-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        transaction.type === "income"
                          ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                          : "bg-[#B77965]/10 text-[#B77965]"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <ArrowDownLeft size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {transaction.merchant}
                      </p>
                      <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                        {getCategory(transaction.category_id)} · {formatDate(transaction.transaction_date)}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {transaction.payment_method ?? transaction.bank ?? "Manual entry"}
                      </p>
                      {approveButton(transaction.id, transaction.status)}
                      {transaction.type === "expense" && (
                        <div className="mt-2">
                          {categoryPicker(transaction.id, transaction.merchant, transaction.category_id)}
                        </div>
                      )}
                    </div>
                  </div>

                  <p
                    className={`shrink-0 text-sm font-semibold tabular-nums ${
                      transaction.type === "income"
                        ? "text-[var(--accent)]"
                        : "text-[var(--foreground)]"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatMoney(Number(transaction.amount))}
                  </p>
                </div>
              ))
            )}
          </div>

          {pageCount > 1 && (
            <div className="flex items-center justify-center gap-4 border-t border-[var(--border-soft)] px-4 py-3 text-sm text-[var(--text-secondary)]">
              <button type="button" disabled={safePage === 1} onClick={() => setPage(safePage - 1)}
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 disabled:opacity-40">
                Previous
              </button>
              <span>Page {safePage} of {pageCount}</span>
              <button type="button" disabled={safePage === pageCount} onClick={() => setPage(safePage + 1)}
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 disabled:opacity-40">
                Next
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="flex flex-col gap-1 border-t border-[var(--border)] bg-[var(--surface-secondary)]/30 px-5 py-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span>
              Showing {pageRows.length} of {transactions.length} transactions
            </span>
            <span>
              {typeFilter === "all"
                ? "All transaction types"
                : typeFilter === "income"
                  ? "Income only"
                  : "Expenses only"}
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
