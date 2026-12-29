
import ThemedSelect from "@/components/themed-select";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import Link from "next/link";
import { ArrowUpRight, ArrowDownLeft, ArrowRight, ChartNoAxesCombined, Wallet } from "lucide-react";

type SpendingItem = {
  month: string;
  income: number;
  expenses: number;
};

type CategoryItem = {
  name: string;
  value: number;
  amount: number;
  color: string;
};

type RecentTransactionItem = {
  id: string;
  name: string;
  category: string;
  date: string;
  amount: number;
  isIncome: boolean;
  icon: string;
  color: string;
};

type DashboardChartsProps = {
  chartPeriod: string;
  setChartPeriod: (value: string) => void;
  customStartMonth: string;
  setCustomStartMonth: (value: string) => void;
  customEndMonth: string;
  setCustomEndMonth: (value: string) => void;
  spendingData: SpendingItem[];
  categoryData: CategoryItem[];
  activeMonth: string;
  getMonthLabel: (month: string) => string;
  money: (amount: number) => string;
};

type RecentTransactionsProps = {
  recentTransactions: RecentTransactionItem[];
  loading: boolean;
  activeMonth: string;
  getMonthLabel: (month: string) => string;
  money: (amount: number) => string;
};

export function DashboardCharts(props: DashboardChartsProps) {
  const {
    chartPeriod, setChartPeriod, customStartMonth, setCustomStartMonth,
    customEndMonth, setCustomEndMonth, spendingData, categoryData,
    activeMonth, getMonthLabel, money
  } = props;

  const totalCategorySpending = categoryData.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <section className="grid min-w-0 gap-5 xl:grid-cols-[1.65fr_1fr]">
      {/* Financial overview */}
      <div className="min-w-0 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <ChartNoAxesCombined size={19} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Financial overview</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Income vs expenses over time
              </p>
            </div>
          </div>

          <div className="shrink-0">
          <ThemedSelect
            value={chartPeriod}
            onChange={(event) => setChartPeriod(event.target.value)}
            className="max-w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
            <option value="custom">Custom range</option>
          </ThemedSelect>
          </div>
        </div>

        {chartPeriod === "custom" && (
          <div className="mt-5 flex flex-wrap gap-4 rounded-xl bg-[var(--surface-secondary)] p-4">
            <div className="min-w-0 flex-1">
              <label className="mb-2 block text-xs font-medium text-[var(--text-muted)]">From</label>
              <input
                type="month"
                value={customStartMonth}
                onChange={(event) => setCustomStartMonth(event.target.value)}
                className="w-full min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <label className="mb-2 block text-xs font-medium text-[var(--text-muted)]">To</label>
              <input
                type="month"
                value={customEndMonth}
                onChange={(event) => setCustomEndMonth(event.target.value)}
                className="w-full min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#778D7A]" />
            Income
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C1A982]" />
            Expenses
          </div>
        </div>

        <div className="mt-5 h-[240px] w-full sm:h-[270px]">
          {spendingData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#778D7A" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#778D7A" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C1A982" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#C1A982" stopOpacity={0.01} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="var(--border-soft)" strokeDasharray="4 5" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                  allowDecimals={false}
                  tickFormatter={(value) => (value >= 1000 ? `₹${value / 1000}k` : `₹${value}`)}
                  width={48}
                />
                <Tooltip
                  formatter={(value) => money(Number(value))}
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--text-primary)",
                    boxShadow: "var(--shadow)",
                  }}
                  labelStyle={{ color: "var(--text-secondary)" }}
                />
                <Area
                  type="monotone"
                  dataKey="income"
                  name="Income"
                  stroke="#778D7A"
                  strokeWidth={2.5}
                  fill="url(#incomeGradient)"
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#C1A982"
                  strokeWidth={2.5}
                  fill="url(#expenseGradient)"
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
              <ChartNoAxesCombined size={25} className="text-[var(--text-muted)]" />
              <p className="text-sm font-medium text-[var(--text-secondary)]">No chart data yet</p>
              <p className="text-xs text-[var(--text-muted)]">Try another date range or add transactions.</p>
            </div>
          )}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="min-w-0 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--accent)]">
            <Wallet size={19} strokeWidth={1.8} />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">Spending by category</h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Where your money goes in {getMonthLabel(activeMonth)}
            </p>
          </div>
        </div>

        <div className="relative mt-4 h-[205px]">
          {categoryData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="amount"
                    nameKey="name"
                    innerRadius={59}
                    outerRadius={83}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {categoryData.map((entry: CategoryItem) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => money(Number(value))}
                    contentStyle={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      color: "var(--text-primary)",
                      boxShadow: "var(--shadow)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[11px] font-medium text-[var(--text-muted)]">Total spent</span>
                <span className="mt-1 max-w-[140px] truncate text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {money(totalCategorySpending)}
                </span>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
              <Wallet size={24} className="text-[var(--text-muted)]" />
              <p className="text-xs text-[var(--text-muted)]">No expense data for this month yet.</p>
            </div>
          )}
        </div>

        <div className="mt-3 max-h-[155px] space-y-3 overflow-y-auto pr-1">
          {categoryData.map((category: CategoryItem) => (
            <div key={category.name} className="flex items-center justify-between gap-3 text-xs">
              <div className="flex min-w-0 items-center gap-2.5 text-[var(--text-secondary)]">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="truncate">{category.name}</span>
              </div>
              <span className="shrink-0 font-semibold tabular-nums text-[var(--text-primary)]">
                {money(category.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RecentTransactions(props: RecentTransactionsProps) {
  const { recentTransactions, loading, activeMonth, getMonthLabel, money } = props;

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] px-5 py-5 sm:px-6">
        <div>
          <h3 className="font-semibold text-[var(--text-primary)]">Recent transactions</h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Latest activity for {getMonthLabel(activeMonth)}
          </p>
        </div>
        <Link
          href="/transactions"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>

      {/* Mobile transaction cards */}
      <div className="divide-y divide-[var(--border-soft)] sm:hidden">
        {recentTransactions.length > 0 ? (
          recentTransactions.map((transaction: RecentTransactionItem) => (
            <div key={transaction.id} className="flex items-center justify-between gap-3 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${transaction.color}`}>
                  {transaction.icon}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {transaction.name}
                  </p>
                  <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                    {transaction.category} · {transaction.date}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className={`text-sm font-semibold tabular-nums ${transaction.isIncome ? "text-[var(--income)]" : "text-[var(--text-primary)]"}`}>
                  {transaction.isIncome ? "+" : "-"}{money(transaction.amount)}
                </p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[var(--text-muted)]">
                  {transaction.isIncome ? <ArrowDownLeft size={11} /> : <ArrowUpRight size={11} />}
                  {transaction.isIncome ? "Income" : "Expense"}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="px-5 py-10 text-center text-sm text-[var(--text-muted)]">
            {loading ? "Loading transactions..." : "No transactions for this month yet."}
          </p>
        )}
      </div>

      {/* Desktop transaction table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="bg-[var(--surface-secondary)]/60 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              <th className="px-6 py-3.5 font-semibold">Transaction</th>
              <th className="px-4 py-3.5 font-semibold">Category</th>
              <th className="px-4 py-3.5 font-semibold">Date</th>
              <th className="px-6 py-3.5 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction: RecentTransactionItem) => (
                <tr
                  key={transaction.id}
                  className="border-t border-[var(--border-soft)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold ${transaction.color}`}>
                        {transaction.icon}
                      </div>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {transaction.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs text-[var(--text-secondary)]">{transaction.category}</td>
                  <td className="px-4 py-4 text-xs text-[var(--text-muted)]">{transaction.date}</td>
                  <td className={`px-6 py-4 text-right text-sm font-semibold tabular-nums ${transaction.isIncome ? "text-[var(--income)]" : "text-[var(--text-primary)]"}`}>
                    {transaction.isIncome ? "+" : "-"}{money(transaction.amount)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-sm text-[var(--text-muted)]">
                  {loading ? "Loading transactions..." : "No transactions for this month yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-soft)] px-5 py-4 sm:px-6">
        <p className="text-xs text-[var(--text-muted)]">
          Showing {recentTransactions.length} recent transactions
        </p>
        <Link href="/transactions" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline">
          All transactions <ArrowUpRight size={13} />
        </Link>
      </div>
    </section>
  );
}
