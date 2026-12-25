"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ChartNoAxesCombined } from "lucide-react";

interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category_id: string | null;
  status: string;
}

interface Category {
  id: string;
  name: string;
  type: string;
  color: string | null;
}

interface DashboardAnalyticsProps {
  transactions: Transaction[];
  categories: Category[];
  loading: boolean;
  activeMonth: string;
  money: (amount: number) => string;
}

const COLORS = [
  "#778D7A",
  "#B77965",
  "#8F8274",
  "#6D8796",
  "#B49A72",
  "#9A8299",
  "#829B9A",
  "#A58C78",
  "#7D8A65",
  "#A87979",
];

function getMonthKey(date: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date(date));

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;

  return `${year}-${month}`;
}

function getMonthLabel(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    month: "short",
    year: "2-digit",
  }).format(new Date(date));
}

export default function DashboardAnalytics({
  transactions,
  categories,
  loading,
  activeMonth,
  money,
}: DashboardAnalyticsProps) {
  const confirmedTransactions = useMemo(
    () => transactions.filter((item) => item.status === "confirmed"),
    [transactions]
  );

  const monthlyData = useMemo(() => {
    const months = new Map<
      string,
      { month: string; income: number; expenses: number; sort: string }
    >();

    confirmedTransactions.forEach((transaction) => {
      const key = getMonthKey(transaction.transaction_date);

      if (!months.has(key)) {
        months.set(key, {
          month: getMonthLabel(transaction.transaction_date),
          income: 0,
          expenses: 0,
          sort: key,
        });
      }

      const entry = months.get(key)!;

      if (transaction.type === "income") {
        entry.income += Number(transaction.amount);
      } else {
        entry.expenses += Number(transaction.amount);
      }
    });

    return Array.from(months.values())
      .sort((a, b) => a.sort.localeCompare(b.sort))
      .slice(-6);
  }, [confirmedTransactions]);

  const categoryData = useMemo(() => {
    return categories
      .filter((category) => category.type === "expense")
      .map((category) => {
        const amount = confirmedTransactions
          .filter(
            (transaction) =>
              transaction.type === "expense" &&
              transaction.category_id === category.id
          )
          .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

        return {
          name: category.name,
          amount,
          color: category.color || COLORS[0],
        };
      })
      .filter((category) => category.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  }, [categories, confirmedTransactions]);

  const hasData = confirmedTransactions.length > 0;

  const chartText = "var(--text-muted)";
  const chartGrid = "var(--border-soft)";
  const tooltipStyle = {
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    color: "var(--foreground)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  };

  return (
    <section className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A96A7]">
          Financial insights
        </p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-[#202B3C] sm:text-2xl">
          Analytics
        </h2>
        <p className="mt-1 text-sm text-[#8A96A7]">
          Understand your income, expenses and spending patterns.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-sm text-[var(--text-muted)]">
          Loading analytics...
        </div>
      ) : (
        <>
          {!hasData ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center sm:p-14">
              <ChartNoAxesCombined size={28} className="mx-auto text-[var(--text-muted)]" />
              <h3 className="mt-5 text-lg font-semibold text-[var(--foreground)]">
                No analytics available yet
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
                Add confirmed transactions to see your financial insights here.
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
                <div className="mb-6">
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    Income vs. Expenses
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Monthly comparison · Last 6 transaction months
                  </p>
                </div>

                <div className="h-[300px] w-full sm:h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartGrid} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: chartText }} axisLine={{ stroke: chartGrid }} tickLine={false} />
                      <YAxis width={65} tick={{ fontSize: 11, fill: chartText }} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`} />
                      <Tooltip formatter={(value) => money(Number(value))} contentStyle={tooltipStyle} cursor={{ fill: "var(--surface-secondary)", opacity: 0.45 }} />
                      <Legend wrapperStyle={{ fontSize: "12px", color: chartText, paddingTop: "12px" }} />
                      <Bar dataKey="income" name="Income" fill="#778D7A" radius={[5, 5, 0, 0]} maxBarSize={42} />
                      <Bar dataKey="expenses" name="Expenses" fill="#B77965" radius={[5, 5, 0, 0]} maxBarSize={42} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    Spending by Category
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    All-time confirmed expenses
                  </p>

                  {categoryData.length === 0 ? (
                    <p className="py-16 text-center text-sm text-[var(--text-muted)]">
                      No categorized expenses yet.
                    </p>
                  ) : (
                    <>
                      <div className="mt-4 h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={categoryData} dataKey="amount" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={58} paddingAngle={3}>
                              {categoryData.map((item, index) => (
                                <Cell key={item.name} fill={item.color || COLORS[index % COLORS.length]} stroke="var(--surface)" strokeWidth={2} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => money(Number(value))} contentStyle={tooltipStyle} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="space-y-3">
                        {categoryData.map((category) => (
                          <div key={category.name} className="flex items-center justify-between gap-3 text-sm">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: category.color }} />
                              <span className="truncate text-[var(--text-secondary)]">{category.name}</span>
                            </div>
                            <span className="shrink-0 font-semibold tabular-nums text-[var(--foreground)]">
                              {money(category.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    Monthly Breakdown
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Income, expenses and net savings
                  </p>

                  <div className="mt-7 space-y-6">
                    {monthlyData.map((month) => {
                      const net = month.income - month.expenses;
                      const total = month.income + month.expenses;

                      return (
                        <div key={month.sort}>
                          <div className="mb-3 flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-[var(--foreground)]">
                              {month.month}
                            </span>
                            <span className={`text-sm font-semibold tabular-nums ${net >= 0 ? "text-[var(--accent)]" : "text-[#B77965]"}`}>
                              {money(net)}
                            </span>
                          </div>

                          <div className="flex h-2.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]">
                            {total > 0 && (
                              <>
                                <div className="rounded-l-full bg-[#778D7A] transition-all" style={{ width: `${(month.income / total) * 100}%` }} />
                                <div className="bg-[#B77965] transition-all" style={{ width: `${(month.expenses / total) * 100}%` }} />
                              </>
                            )}
                          </div>

                          <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[var(--text-muted)]">
                            <span>
                              <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#778D7A]" />
                              Income: {money(month.income)}
                            </span>
                            <span>
                              <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#B77965]" />
                              Expenses: {money(month.expenses)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}
