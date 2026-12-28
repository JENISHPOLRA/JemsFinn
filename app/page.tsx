
"use client";

import { Plus } from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { getDashboardData } from "@/lib/services/dashboard";
import { createClient } from "@/lib/services/client";
import AddTransactionDialog from "@/components/add-transaction-dialog";
import { DashboardSidebar, DashboardHeader } from "@/components/dashboard/dashboard-shell";
import DashboardOverview from "@/components/dashboard/dashboard-overview";
import { DashboardCharts } from "@/components/dashboard/dashboard-activity";
import SafeToSpend from "@/components/dashboard/safe-to-spend";
import { setViewMonth } from "@/lib/month-store";
import TodayExpense from "@/components/today-expense";
import { Intro, Ticker } from "@/components/dashboard/show";
import { FEATURES } from "@/lib/features";
import { Wrapped, CoinDrop, SwipeMonths, QuickAdd } from "@/components/wow/wow";
import { Subscriptions } from "@/components/wow/subscriptions";
import PageSections from "@/components/page-sections";
import MonthlyBalanceModal from "@/components/dashboard/monthly-balance-modal";

const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function getMonthKey(date: string | Date) {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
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

function getMonthStart(month: string) {
  return `${month}-01`;
}

function getMonthLabel(month: string) {
  if (!month || !month.includes("-")) return "Select a month";

  const [year, monthNumber] = month.split("-").map(Number);

  return new Date(year, monthNumber - 1, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export default function Home() {
  const [dashboardData, setDashboardData] = useState<Awaited<ReturnType<typeof getDashboardData>> | null>(null);
  const [loading, setLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");

  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [customStartMonth, setCustomStartMonth] = useState("");
  const [customEndMonth, setCustomEndMonth] = useState("");

  const [monthlyBalanceDraft, setMonthlyBalanceDraft] = useState("");
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [savingMonthlyBalance, setSavingMonthlyBalance] = useState(false);
  const [balanceMessage, setBalanceMessage] = useState("");

  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [fullForm, setFullForm] = useState(false);
  const [chartPeriod, setChartPeriod] = useState("6");

  const monthlyBalance = dashboardData?.monthlyBalance ?? null;
  const monthlyBalanceFinalizedAt = dashboardData?.monthlyBalanceFinalizedAt ?? null;
  const finalizedTotalSaving = dashboardData?.finalizedTotalSaving ?? 0;
  const monthlyNetExpense = dashboardData?.summary.monthlyNetExpense ?? 0;

  const currentMonth = currentDate ? getMonthKey(currentDate) : "";
  const activeMonth = selectedMonth ? selectedMonth.slice(0, 7) : "";

  const isCurrentMonth = Boolean(currentMonth && activeMonth === currentMonth);
  const hasSavedMonthlyBalance = monthlyBalance !== null;
  const canEnterMonthlyBalance =
    isCurrentMonth && !hasSavedMonthlyBalance && !monthlyBalanceFinalizedAt;

  const monthlySaving =
    monthlyBalance !== null
      ? monthlyBalance - monthlyNetExpense
      : null;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const now = new Date();

      setCurrentDate(now);
      setSelectedMonth(getMonthStart(getMonthKey(now)));

      const start = new Date(now);
      start.setMonth(start.getMonth() - 5);

      setCustomStartMonth(getMonthKey(start));
      setCustomEndMonth(getMonthKey(now));
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selectedMonth) return;

    let cancelled = false;

    async function loadDashboard() {
      try {
        const data = await getDashboardData(selectedMonth);

        if (!cancelled) {
          setDashboardData(data);
          setDashboardError("");
        }
      } catch (error) {
        console.error("Dashboard loading error:", error);

        if (!cancelled) {
          setDashboardError(
            error instanceof Error
              ? error.message
              : "Unable to load dashboard data."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [selectedMonth]);

  async function refreshDashboard() {
    if (!selectedMonth) return;

    setLoading(true);

    try {
      const data = await getDashboardData(selectedMonth);
      setDashboardData(data);
      setDashboardError("");
    } catch (error) {
      console.error("Dashboard refresh error:", error);
      setDashboardError(
        error instanceof Error
          ? error.message
          : "Unable to refresh dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const reload = () => void refreshDashboard();
    window.addEventListener("pb:data", reload);
    return () => window.removeEventListener("pb:data", reload);
  });

  useEffect(() => setViewMonth(activeMonth), [activeMonth]);

  function openBalanceModal() {
    setBalanceMessage("");
    setMonthlyBalanceDraft("");
    setShowBalanceModal(true);
  }

  async function saveMonthlyBalance() {
    const amount = Number(monthlyBalanceDraft);

    if (!selectedMonth || !isCurrentMonth) {
      setBalanceMessage("A new monthly balance can only be entered for the current month.");
      return;
    }

    if (hasSavedMonthlyBalance || monthlyBalanceFinalizedAt) {
      setBalanceMessage("A monthly balance has already been saved for this month.");
      return;
    }

    if (
      monthlyBalanceDraft.trim() === "" ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      setBalanceMessage("Please enter a valid monthly balance.");
      return;
    }

    try {
      setSavingMonthlyBalance(true);
      setBalanceMessage("");

      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      // Insert only. Never use upsert because a saved balance must not be overwritten.
      const { error } = await supabase
        .from("monthly_balances")
        .insert({
          user_id: user.id,
          month_start: selectedMonth,
          opening_balance: amount,
        });

      if (error) {
        if (error.code === "23505") {
          throw new Error("A monthly balance has already been saved for this month.");
        }

        throw error;
      }

      const refreshedData = await getDashboardData(selectedMonth);
      setDashboardData(refreshedData);
      setMonthlyBalanceDraft("");
      setBalanceMessage("Monthly balance saved and locked successfully.");
    } catch (error) {
      console.error("Monthly balance save error:", error);

      setBalanceMessage(
        error instanceof Error
          ? error.message
          : "Unable to save monthly balance."
      );
    } finally {
      setSavingMonthlyBalance(false);
    }
  }

  const categoryData = (dashboardData?.categorySpending ?? []).map((category) => ({
    name: category.name,
    value: category.amount,
    amount: category.amount,
    color: category.color ?? "#A5BCEB",
  }));

  const spendingData = useMemo(() => {
    if (!dashboardData || !selectedMonth) return [];

    const selected = selectedMonth.slice(0, 7);
    let startMonth: string;
    let endMonth: string;

    if (chartPeriod === "custom") {
      startMonth = customStartMonth;
      endMonth = customEndMonth;
    } else {
      const [year, month] = selected.split("-").map(Number);
      const endDate = new Date(year, month - 1, 1);
      const startDate = new Date(year, month - Number(chartPeriod), 1);

      startMonth = getMonthKey(startDate);
      endMonth = getMonthKey(endDate);
    }

    if (!startMonth || !endMonth || startMonth > endMonth) return [];

    const [startYear, startMonthNumber] = startMonth.split("-").map(Number);
    const [endYear, endMonthNumber] = endMonth.split("-").map(Number);

    const startDate = new Date(startYear, startMonthNumber - 1, 1);
    const endDate = new Date(endYear, endMonthNumber - 1, 1);

    const months: { month: string; income: number; expenses: number }[] = [];
    const cursor = new Date(startDate);

    while (cursor <= endDate && months.length < 120) {
      const monthKey = getMonthKey(cursor);

      const monthTransactions = dashboardData.transactions.filter(
        (transaction) =>
          transaction.status === "confirmed" &&
          getMonthKey(transaction.transaction_date) === monthKey
      );

      const income = monthTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const expenses = monthTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      months.push({
        month: cursor.toLocaleString("en-IN", {
          month: "short",
          year: "2-digit",
        }),
        income,
        expenses,
      });

      cursor.setMonth(cursor.getMonth() + 1);
    }

    return months;
  }, [dashboardData, selectedMonth, chartPeriod, customStartMonth, customEndMonth]);

  const formattedDate = currentDate
    ? new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(currentDate)
    : "";

  const greeting = currentDate
    ? (() => {
        const hour = Number(
          new Intl.DateTimeFormat("en-IN", {
            hour: "2-digit",
            hourCycle: "h23",
            timeZone: "Asia/Kolkata",
          }).format(currentDate)
        );

        if (hour >= 22 || hour < 5) return "Still up, Priyansh? 🌙";
        return hour < 12
          ? "Rise and shine, Priyansh ☀️"
          : hour < 17
            ? "Hope your day’s going great, Priyansh 👋"
            : "Good evening, Priyansh ✨";
      })()
    : "Welcome, Priyansh 👋";

  return (
    <>
      <main className="pb-page min-h-screen pb-28 md:pb-0 text-[var(--text-primary)]">
        <div className="flex min-h-screen">
          <DashboardSidebar
            loading={loading}
            finalizedTotalSaving={finalizedTotalSaving}
            money={money}
          />

          {/* Main content */}
          <section className="min-w-0 flex-1">
                        <DashboardHeader
              transactions={dashboardData?.transactions ?? []}
              selectedMonth={selectedMonth}
              onMonthChange={(month: string) => {
                setLoading(true);
                setDashboardError("");
                setSelectedMonth(`${month}-01`);
              }}
              finalizedTotalSaving={finalizedTotalSaving}
              money={money}
              formattedDate={formattedDate}
              greeting={greeting}
              dashboardData={dashboardData}
              loading={loading}
              dashboardError={dashboardError}
              setShowAddTransaction={setShowAddTransaction}
            />

            <div id="overview" className="mx-auto max-w-[1500px] space-y-7 p-5 sm:p-8 lg:p-10">
              {/* Heading */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm text-[#8A96A7]">{formattedDate}</p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
                    {greeting}
                  </h2>
                  <p className="mt-1 text-sm text-[#8A96A7]">
                  </p>

                  {!loading && !dashboardError && dashboardData && (
                    <p className="mt-2 text-xs text-[#45A477]">
                    </p>
                  )}

                  {loading && (
                    <p className="mt-2 text-xs text-[#8A96A7]">
                      Connecting to your database...
                    </p>
                  )}

                  {dashboardError && (
                    <p className="mt-2 text-xs text-red-500">
                      Database error: {dashboardError}
                    </p>
                  )}
                </div>

              </div>

              <DashboardOverview
                selectedMonth={selectedMonth}
                setLoading={setLoading}
                setDashboardError={setDashboardError}
                setSelectedMonth={setSelectedMonth}
                activeMonth={activeMonth}
                getMonthLabel={getMonthLabel}
                monthlyBalance={monthlyBalance}
                openBalanceModal={openBalanceModal}
                loading={loading}
                canEnterMonthlyBalance={canEnterMonthlyBalance}
                monthlyNetExpense={monthlyNetExpense}
                monthlySaving={monthlySaving}
                money={money}
              />

              <Ticker transactions={dashboardData?.transactions ?? []} money={money} />

              {isCurrentMonth && !loading && (
                <SafeToSpend
                  month={activeMonth}
                  moneyLeft={monthlySaving}
                  spent={monthlyNetExpense}
                />
              )}


              <DashboardCharts
                chartPeriod={chartPeriod}
                setChartPeriod={setChartPeriod}
                customStartMonth={customStartMonth}
                setCustomStartMonth={setCustomStartMonth}
                customEndMonth={customEndMonth}
                setCustomEndMonth={setCustomEndMonth}
                spendingData={spendingData}
                categoryData={categoryData}
                activeMonth={activeMonth}
                getMonthLabel={getMonthLabel}
                money={money}
              />

            </div>

            <PageSections />
          </section>
        </div>
      </main>

      <MonthlyBalanceModal
        showBalanceModal={showBalanceModal}
        monthlyBalance={monthlyBalance}
        activeMonth={activeMonth}
        getMonthLabel={getMonthLabel}
        money={money}
        setShowBalanceModal={setShowBalanceModal}
        canEnterMonthlyBalance={canEnterMonthlyBalance}
        monthlyBalanceDraft={monthlyBalanceDraft}
        setMonthlyBalanceDraft={setMonthlyBalanceDraft}
        balanceMessage={balanceMessage}
        savingMonthlyBalance={savingMonthlyBalance}
        saveMonthlyBalance={saveMonthlyBalance}
        currentMonth={currentMonth}
      />

      <button
        type="button"
        onClick={() => setShowAddTransaction(true)}
        aria-label="Add transaction"
        title="Add transaction"
        className="fixed bottom-6 right-6 z-30 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[#15120a] shadow-2xl transition hover:bg-[var(--accent-hover)]"
      >
        <Plus size={26} />
      </button>

      {/* phones: today's spending sits above the bottom bar */}
      <TodayExpense
        transactions={dashboardData?.transactions ?? []}
        className="fixed bottom-[calc(max(env(safe-area-inset-bottom),12px)+76px)] right-5 z-30 flex h-10 bg-[#16151e] shadow-2xl md:hidden"
      />

      <Intro />

      {/* Add transaction dialog */}
      {FEATURES.wrapped && <Wrapped transactions={dashboardData?.transactions ?? []} />}
      {FEATURES.subscriptions && <Subscriptions transactions={dashboardData?.transactions ?? []} />}
      {FEATURES.coinDrop && <CoinDrop />}
      {FEATURES.swipeMonths && (
        <SwipeMonths month={activeMonth} max={currentMonth} onChange={(m) => { setLoading(true); setSelectedMonth(getMonthStart(m)); }} />
      )}
      {FEATURES.quickAdd && showAddTransaction && !fullForm && window.innerWidth < 768 && (
        <QuickAdd
          onClose={() => setShowAddTransaction(false)}
          onMore={() => setFullForm(true)}
          onSuccess={() => {
            setShowAddTransaction(false);
            window.dispatchEvent(new Event("pb:added"));
            void refreshDashboard();
          }}
        />
      )}

      {showAddTransaction && (!FEATURES.quickAdd || fullForm || window.innerWidth >= 768) && (
        <AddTransactionDialog
          onClose={() => { setShowAddTransaction(false); setFullForm(false); }}
          onSuccess={async () => {
            setShowAddTransaction(false);
            setFullForm(false);
            window.dispatchEvent(new Event("pb:added")); // refresh the Transactions list
            setLoading(true);

            try {
              const data = await getDashboardData(selectedMonth);
              setDashboardData(data);
              setDashboardError("");
            } catch (error) {
              setDashboardError(
                error instanceof Error
                  ? error.message
                  : "Unable to refresh dashboard data."
              );
            } finally {
              setLoading(false);
            }
          }}
        />
      )}
    </>
  );
}
