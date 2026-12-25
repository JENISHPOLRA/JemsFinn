import { Wallet, ChartNoAxesCombined, ArrowUpRight, LockKeyhole } from "lucide-react";

export default function DashboardOverview(props: any) {
  const {
    selectedMonth, setLoading, setDashboardError, setSelectedMonth, getMonthStart,
    activeMonth, getMonthLabel, monthlyBalance, openBalanceModal,
    loading, canEnterMonthlyBalance, monthlyNetExpense, monthlySaving, money
  } = props;

  return (
    <section className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          title="Monthly Balance"
          value={loading ? "Loading..." : monthlyBalance === null ? "Not set" : money(monthlyBalance)}
          note={
            monthlyBalance !== null
              ? "Fixed balance for this month"
              : canEnterMonthlyBalance
                ? "Set your opening balance"
                : "No balance recorded"
          }
          icon={<Wallet size={20} strokeWidth={1.7} />}
          onClick={openBalanceModal}
          action={monthlyBalance !== null ? <LockKeyhole size={14} /> : <ArrowUpRight size={15} />}
          featured
        />

        <SummaryCard
          title="Monthly Expense"
          value={loading ? "Loading..." : money(monthlyNetExpense)}
          note={`Net outflow in ${getMonthLabel(activeMonth)}`}
          icon={<ChartNoAxesCombined size={20} strokeWidth={1.7} />}
          tone="expense"
        />

        <SummaryCard
          title="Monthly Saving"
          value={loading ? "Loading..." : monthlySaving === null ? "Not available" : money(monthlySaving)}
          note="Balance minus monthly expense"
          icon={<Wallet size={20} strokeWidth={1.7} />}
          tone="saving"
        />
      </div>
    </section>
  );
}

function SummaryCard({
  title,
  value,
  note,
  icon,
  action,
  onClick,
  featured = false,
  tone = "default",
}: {
  title: string;
  value: string;
  note: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
  onClick?: () => void;
  featured?: boolean;
  tone?: "default" | "expense" | "saving";
}) {
  const iconStyle =
    tone === "expense"
      ? "bg-[#F0E3DB] text-[#A66F5D] dark:bg-[#493A3A] dark:text-[#D18F82]"
      : tone === "saving"
        ? "bg-[#E2E9DF] text-[#647B68] dark:bg-[#293D3A] dark:text-[#9BB69A]"
        : "bg-[var(--surface-secondary)] text-[var(--accent)]";

  const content = (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--text-secondary)]">{title}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconStyle}`}>
          {icon}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="break-words text-[25px] font-semibold tracking-tight text-[var(--text-primary)] sm:text-[27px]">
          {value}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          {note}
          {action && <span className="ml-auto text-[var(--accent)]">{action}</span>}
        </p>
      </div>
    </>
  );

  return (
    <div
      className={`min-w-0 rounded-2xl border p-5 transition-all duration-200 sm:p-6 ${
        featured
          ? "border-[var(--accent)]/35 bg-[var(--surface)] shadow-[var(--shadow)] hover:border-[var(--accent)]/60"
          : "border-[var(--border-soft)] bg-[var(--surface)] shadow-[var(--shadow)] hover:-translate-y-0.5 hover:border-[var(--border)]"
      }`}
    >
      {onClick ? (
        <button type="button" onClick={onClick} className="w-full text-left">
          {content}
        </button>
      ) : (
        content
      )}
    </div>
  );
}
