"use client";

import { useEffect, useState } from "react";

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

type Props = { month: string; moneyLeft: number | null; spent: number };

export default function SafeToSpend({ month, moneyLeft, spent }: Props) {
  const [bills, setBills] = useState("");
  const [target, setTarget] = useState("");
  const key = `pb-safe-${month}`; // numbers are kept separately for each month

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
      setBills(saved.bills ?? "");
      setTarget(saved.target ?? "");
    } catch {
      /* nothing saved yet */
    }
  }, [key]);

  const save = (nextBills: string, nextTarget: string) => {
    setBills(nextBills);
    setTarget(nextTarget);
    try {
      localStorage.setItem(key, JSON.stringify({ bills: nextBills, target: nextTarget }));
    } catch {
      /* storage blocked: still works until the page is closed */
    }
  };

  // days left in this month in India, counting today
  const [year, mon, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })
    .format(new Date())
    .split("-")
    .map(Number);
  const daysLeft = new Date(year, mon, 0).getDate() - day + 1;

  const free = moneyLeft === null ? null : moneyLeft - (Number(bills) || 0) - (Number(target) || 0);
  const short = free !== null && free < 0;

  // month-end forecast: the rest of the month at this month's average daily spending
  const pace = Math.max(0, spent) / day;
  const forecast = moneyLeft === null ? null : moneyLeft - pace * (daysLeft - 1);

  const field = (label: string, value: string, change: (v: string) => void) => (
    <label className="text-xs text-[var(--text-muted)]">
      {label}
      <input
        type="number"
        min="0"
        inputMode="numeric"
        value={value}
        onChange={(e) => change(e.target.value)}
        placeholder="0"
        className="mt-1 block w-36 rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-2 text-sm text-[var(--text-primary)]"
      />
    </label>
  );

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm text-[var(--text-muted)]">Safe to spend today</p>
        <p className={`mt-1 text-4xl font-bold ${short ? "text-red-400" : "text-[var(--accent)]"}`}>
          {free === null ? "—" : inr(Math.max(0, Math.floor(free / daysLeft)))}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {free === null
            ? "Add this month's balance to see your daily amount."
            : short
              ? `You are short by ${inr(-free)} for your bills and savings.`
              : `Per day for ${daysLeft} day(s), including today.`}
        </p>
        {forecast !== null && (
          <p className={`mt-3 text-sm ${forecast < 0 ? "text-red-400" : "text-[var(--text-secondary)]"}`}>
            At this pace ({inr(pace)} a day), you will{" "}
            {forecast < 0 ? `overspend by ${inr(-forecast)}` : `save about ${inr(forecast)}`} this month.
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {field("Upcoming bills (₹)", bills, (v) => save(v, target))}
        {field("Savings target (₹)", target, (v) => save(bills, v))}
      </div>
    </div>
  );
}
