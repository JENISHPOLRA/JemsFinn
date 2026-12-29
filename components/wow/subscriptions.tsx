"use client";
import { useEffect, useState } from "react";

const DAY = 86400000;
const date = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/** Same shop, similar amount, steady gap of 3 weeks to 3 months. */
export function findSubscriptions(transactions: any[], now = Date.now()) {
  const shops = new Map<string, any[]>();
  transactions
    .filter((t) => t.status === "confirmed" && t.type === "expense" && t.merchant && t.merchant !== "Quick expense")
    .forEach((t) => {
      const key = t.merchant.trim().toLowerCase();
      shops.set(key, [...(shops.get(key) ?? []), t]);
    });
  return [...shops.values()].flatMap((list) => {
    const p = list.map((t) => ({ at: +new Date(t.transaction_date), amount: Number(t.amount), name: t.merchant })).sort((a, b) => a.at - b.at).slice(-4);
    if (p.length < 2) return [];
    const last = p[p.length - 1];
    const gaps = p.slice(1).map((x, i) => Math.round((x.at - p[i].at) / DAY));
    const gap = [...gaps].sort((a, b) => a - b)[Math.floor(gaps.length / 2)];
    // two payments are only enough when the amount is exactly the same
    const steady = p.every((x) => Math.abs(x.amount - last.amount) <= (p.length > 2 ? last.amount * 0.15 : 0));
    const next = last.at + gap * DAY;
    if (!steady || gap < 20 || gap > 100 || gaps.some((g) => Math.abs(g - gap) > 5) || now - next > 10 * DAY) return [];
    return [{ name: last.name, amount: last.amount, gap, next, in: Math.ceil((next - now) / DAY) }];
  }).sort((a, b) => a.next - b.next);
}

export function Subscriptions({ transactions }: { transactions: any[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener("pb:subs", show);
    return () => removeEventListener("pb:subs", show);
  }, []);
  if (!open) return null;
  const subs = findSubscriptions(transactions);
  return (
    <div role="dialog" aria-label="Subscriptions" onClick={() => setOpen(false)} className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 md:items-center">
      <div onClick={(e) => e.stopPropagation()} className="max-h-[80vh] w-full max-w-md overflow-y-auto rounded-t-[28px] border border-black/10 bg-[#ffffff] p-5 text-[#12303a] md:rounded-[28px]">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Subscriptions</h2><button aria-label="Close" onClick={() => setOpen(false)} className="p-2">✕</button></div>
        {!subs.length && <p className="py-6 text-sm opacity-70">No repeating payments found yet. They show up after a shop is paid on a steady cycle.</p>}
        {subs.map((s) => (
          <div key={s.name} className="flex justify-between gap-3 border-t border-black/10 py-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{s.name}</p>
              <p className="text-xs opacity-60">Every {s.gap} days · next about {date(s.next)}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-bold">₹{s.amount.toLocaleString("en-IN")}</p>
              <p className="text-xs text-[#ff9152]">{s.in < 0 ? "Overdue" : s.in === 0 ? "Today" : `in ${s.in} days`}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
