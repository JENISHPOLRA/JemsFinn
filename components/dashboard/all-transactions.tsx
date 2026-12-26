"use client";

import ThemedSelect from "@/components/themed-select";

import { useMemo, useState } from "react";
import {
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  transaction_date: string;
  created_at?: string | null;
  payment_method: string | null;
  bank: string | null;
  status: string;
  category_id: string | null;
}

interface Category {
  id: string;
  name: string;
}

interface AllTransactionsProps {
  transactions: Transaction[];
  categories: Category[];
  loading: boolean;
  onRefresh: () => void;
  money: (amount: number) => string;
}

export default function AllTransactions({
  transactions,
  categories,
  loading,
  onRefresh,
  money,
}: AllTransactionsProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => {
        const dateDifference =
          new Date(b.transaction_date).getTime() -
          new Date(a.transaction_date).getTime();

        if (dateDifference !== 0) return dateDifference;

        return (
          new Date(b.created_at ?? 0).getTime() -
          new Date(a.created_at ?? 0).getTime()
        );
      })
      .filter((transaction) => {
        const matchesSearch = transaction.merchant
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesType =
          typeFilter === "all" || transaction.type === typeFilter;

        return matchesSearch && matchesType;
      });
  }, [transactions, search, typeFilter]);

  const getCategory = (categoryId: string | null) =>
    categories.find((category) => category.id === categoryId)?.name ??
    "Uncategorized";

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }).format(new Date(date));

  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const totalExpenses = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  return (
    <section className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A96A7]">
          Your activity
        </p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-[#202B3C] sm:text-2xl">
          Transactions
        </h2>
        <p className="mt-1 text-sm text-[#8A96A7]">
          Your complete financial history, all in one place.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              Total transactions
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--text-secondary)]">
              <Wallet size={19} />
            </div>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)] tabular-nums sm:text-3xl">
            {transactions.length.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            All recorded transactions
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              Filtered income
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <TrendingUp size={19} />
            </div>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-[var(--accent)] tabular-nums sm:text-3xl">
            {money(totalIncome)}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Income in current results
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              Filtered expenses
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B77965]/10 text-[#B77965]">
              <TrendingDown size={19} />
            </div>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-[#B77965] tabular-nums sm:text-3xl">
            {money(totalExpenses)}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Expenses in current results
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              All transactions
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Search and review every recorded transaction.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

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
                filteredTransactions.map((transaction) => (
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
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {transaction.bank ?? "Manual entry"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                      {getCategory(transaction.category_id)}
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
                        {money(Number(transaction.amount))}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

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
            filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between gap-3 px-4 py-4"
              >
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
                  {money(Number(transaction.amount))}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="flex flex-col gap-1 border-t border-[var(--border)] bg-[var(--surface-secondary)]/30 px-5 py-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </span>
          <span>
            {typeFilter === "all"
              ? "All transaction types"
              : typeFilter === "income"
                ? "Income only"
                : "Expenses only"}
          </span>
        </div>
      </div>
    </section>
  );
}
