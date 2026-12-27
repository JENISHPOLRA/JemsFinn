"use client";

import { useEffect, useState } from "react";

const dayIST = (date: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(date);

/** Today's spending (India time). Starts again at ₹0 after midnight. */
export default function TodayExpense({ transactions, className = "" }: { transactions: any[]; className?: string }) {
  const [today, setToday] = useState("");

  useEffect(() => {
    const tick = () => setToday(dayIST(new Date()));
    tick();
    const timer = setInterval(tick, 30_000); // notices midnight while the app stays open
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  const total = today
    ? transactions
        .filter((t) => t.type === "expense" && dayIST(new Date(t.transaction_date)) === today)
        .reduce((sum, t) => sum + Number(t.amount), 0)
    : 0;

  return (
    <div className={`items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border)] px-4 ${className}`}>
      <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Today</span>
      <span className="text-sm font-bold text-[var(--text-primary)]">
        {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(total)}
      </span>
    </div>
  );
}
