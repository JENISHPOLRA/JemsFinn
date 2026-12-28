"use client";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/services/client";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const day = (d: string | Date) => new Date(d).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** Month Wrapped is open for: its last day, then the 1st to 5th of the next month (India time). Otherwise null. */
export function wrappedMonth(now = new Date()) {
  const [y, m, d] = day(now).split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (d === last) return day(now).slice(0, 7);
  return d <= 5 ? new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 7) : null;
}

/** Opened from the P menu through the "pb:wrapped" event. */
export function Wrapped({ transactions }: { transactions: any[] }) {
  const [i, setI] = useState(-1);
  const [month, setMonth] = useState("");
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    const open = async (e: Event) => {
      const m = (e as CustomEvent<string>).detail;
      const { data } = await createClient().from("monthly_balances").select("opening_balance").eq("month_start", `${m}-01`).maybeSingle();
      setBalance(data ? Number(data.opening_balance) : null);
      setMonth(m);
      setI(0);
    };
    addEventListener("pb:wrapped", open);
    return () => removeEventListener("pb:wrapped", open);
  }, []);

  if (i < 0) return null;
  const label = new Date(`${month}-01T12:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const inMonth = transactions.filter((t) => t.status === "confirmed" && day(t.transaction_date).startsWith(month));
  const list = inMonth.filter((t) => t.type === "expense");
  const spent = list.reduce((s, t) => s + Number(t.amount), 0);
  const income = inMonth.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const saved = balance === null ? null : balance - (spent - income);
  const top = (key: (t: any) => string) => {
    const m = new Map<string, number>();
    list.forEach((t) => m.set(key(t), (m.get(key(t)) ?? 0) + Number(t.amount)));
    return [...m].sort((a, b) => b[1] - a[1])[0];
  };
  const shop = list.length ? top((t) => t.merchant || "Unknown") : ["", 0] as const;
  const big = list.length ? top((t) => day(t.transaction_date)) : [`${month}-01`, 0] as const;
  const slides = !list.length ? [["Nothing to wrap", inr(0), `No spending in ${label}`]] : [
    ["You spent", inr(spent), `across ${list.length} payments in ${label}`],
    ["Your favourite place", shop[0], inr(shop[1])],
    ["Biggest day", new Date(big[0]).toLocaleDateString("en-IN", { day: "numeric", month: "long" }), inr(big[1])],
    ...(saved === null ? [] : [[saved >= 0 ? "You kept" : "You went over by", inr(Math.abs(saved)), "from this month’s balance"]]),
  ];
  const s = slides[i];
  return (
    <>
      {s && (
        <div role="dialog" aria-label="Monthly Wrapped" onClick={(e) => { const next = e.clientX < window.innerWidth / 3 ? Math.max(0, i - 1) : i + 1; setI(next < slides.length ? next : -1); }}
          className="!m-0 fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-[#2a2140] via-[#16151e] to-[#4a3a14] p-8 text-center text-[#f5f0dc]">
          <div className="absolute inset-x-4 top-4 flex gap-1">{slides.map((_, n) => <span key={n} className={`h-1 flex-1 rounded ${n <= i ? "bg-[#fff]" : "bg-[#fff]/25"}`} />)}</div>
          <button aria-label="Close" onClick={(e) => { e.stopPropagation(); setI(-1); }} className="absolute right-4 top-8 p-2 text-2xl">✕</button>
          <p className="text-lg opacity-70">{s[0]}</p>
          <p className="my-4 break-words text-5xl font-black">{s[1]}</p>
          <p className="opacity-70">{s[2]}</p>
        </div>
      )}
    </>
  );
}

export function CoinDrop() {
  const coin = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const drop = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const card = document.querySelector("#overview .rounded-3xl:has(.lucide)") ?? document.querySelector("#overview");
      card?.scrollIntoView({ block: "center" });
      const r = card!.getBoundingClientRect();
      coin.current?.animate(
        [{ opacity: 1, transform: `translate(${innerWidth / 2 - 24}px, ${innerHeight - 90}px)` },
         { opacity: 1, transform: `translate(${innerWidth * 0.75}px, ${innerHeight * 0.3}px) rotateY(540deg) scale(1.4)` },
         { opacity: 0, transform: `translate(${r.left + r.width / 2 - 24}px, ${r.top + r.height / 2 - 24}px) rotateY(1080deg) scale(.5)` }],
        { duration: 1100, easing: "ease-in-out" });
    };
    addEventListener("pb:added", drop);
    return () => removeEventListener("pb:added", drop);
  }, []);
  return <div ref={coin} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[55] flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#f4e3b0] bg-[#d8b56a] text-xl font-black text-[#15120a] opacity-0">₹</div>;
}

export function SwipeMonths({ month, max, onChange }: { month: string; max: string; onChange: (m: string) => void }) {
  useEffect(() => {
    let x = 0, y = 0, ok = false;
    const start = (e: TouchEvent) => {
      const el = e.target as HTMLElement;
      ok = e.touches.length === 1 && !!el.closest("#overview") && !el.closest("svg, input, select, [role=dialog], .overflow-x-auto, .pb-ticker");
      x = e.touches[0].clientX; y = e.touches[0].clientY;
    };
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x;
      if (!ok || !month || Math.abs(dx) < 80 || Math.abs(dx) < 2 * Math.abs(e.changedTouches[0].clientY - y)) return;
      const [yy, mm] = month.split("-").map(Number);
      const d = new Date(Date.UTC(yy, mm - 1 + (dx < 0 ? 1 : -1), 1)).toISOString().slice(0, 7);
      if (d > max) return;
      document.getElementById("overview")?.animate([{ transform: `translateX(${dx < 0 ? 40 : -40}px)`, opacity: 0.3 }, { transform: "none", opacity: 1 }], 300);
      onChange(d);
    };
    addEventListener("touchstart", start, { passive: true });
    addEventListener("touchend", end, { passive: true });
    return () => { removeEventListener("touchstart", start); removeEventListener("touchend", end); };
  }, [month, max, onChange]);
  return null;
}

export function QuickAdd({ onClose, onSuccess, onMore }: { onClose: () => void; onSuccess: () => void; onMore: () => void }) {
  const [amount, setAmount] = useState("");
  const [cats, setCats] = useState<{ id: string; name: string; type: string }[]>([]);
  const [cat, setCat] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    createClient().from("categories").select("id, name, type").order("name")
      .then(({ data, error }) => (error ? setError(error.message) : setCats((data ?? []).filter((c) => c.type === "expense"))));
  }, []);

  const press = (k: string) => setAmount((a) =>
    k === "⌫" ? a.slice(0, -1) : /^\d{0,7}(\.\d{0,2})?$/.test(a + k) ? a + k : a);

  async function save() {
    setBusy(true); setError("");
    const db = createClient();
    const { data: { user } } = await db.auth.getUser();
    const { error } = user
      ? await db.from("transactions").insert({
          user_id: user.id, type: "expense", amount: Number(amount), status: "confirmed", source: "manual", payment_method: "UPI",
          merchant: cats.find((c) => c.id === cat)?.name ?? "Quick expense", category_id: cat || null,
          transaction_date: new Date(`${day(new Date())}T12:00:00+05:30`).toISOString(),
        })
      : { error: { message: "Please log in again." } };
    if (error) { setError(error.message); setBusy(false); return; }
    onSuccess();
  }

  return (
    <div role="dialog" aria-label="Quick add expense" className="fixed inset-0 z-50 flex items-end bg-black/60" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full rounded-t-[28px] border-t border-white/15 bg-[#16151e] p-5 text-[#f5f0dc]">
        <p className="text-center text-5xl font-black">₹{amount || "0"}</p>
        <div className="my-4 flex gap-2 overflow-x-auto">
          {cats.map((c) => <button key={c.id} onClick={() => setCat(c.id === cat ? "" : c.id)} aria-pressed={c.id === cat} className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm aria-pressed:bg-[#d8b56a] aria-pressed:text-[#15120a]">{c.name}</button>)}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["1","2","3","4","5","6","7","8","9",".","0","⌫"].map((k) => <button key={k} onClick={() => press(k)} className="rounded-2xl bg-white/5 py-3 text-2xl active:bg-white/15">{k}</button>)}
        </div>
        {error && <p role="alert" className="mt-2 text-sm text-red-300">{error}</p>}
        <button onClick={save} disabled={busy || !(Number(amount) > 0)} className="mt-3 w-full rounded-full bg-[#d8b56a] py-3 font-bold text-[#15120a] disabled:opacity-40">{busy ? "Saving…" : "Save expense"}</button>
        <button onClick={onMore} className="mt-2 w-full py-2 text-sm opacity-70">More details or income</button>
      </div>
    </div>
  );
}
