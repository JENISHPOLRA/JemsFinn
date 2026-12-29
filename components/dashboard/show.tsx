"use client";

import { useEffect, useRef, useState } from "react";

/** Rolls the digits of an already formatted amount, e.g. "₹3,659", up to its value. */
export function CountUp({ text }: { text: string }) {
  const target = Number(text.replace(/[^0-9.]/g, ""));
  const numeric = /\d/.test(text);
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    if (!numeric) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(target);
    const begin = from.current;
    let start = 0;
    let frame = requestAnimationFrame(function step(time) {
      start ||= time;
      const k = Math.min((time - start) / 1400, 1);
      from.current = begin + (target - begin) * (1 - Math.pow(1 - k, 4));
      setShown(from.current);
      if (k < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, numeric]);

  if (!numeric || shown === target) return <>{text}</>;
  const sign = text.trim().startsWith("-") ? "-" : "";
  return <>{`${sign}₹${Math.round(shown).toLocaleString("en-IN")}`}</>;
}

/** 0 → 100% curtain, shown once each time the app is opened. */
export function Intro() {
  const [percent, setPercent] = useState<number | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("pb-intro") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      sessionStorage.setItem("pb-intro", "1");
    } catch {
      return;
    }
    let value = 0;
    setPercent(0);
    const timer = setInterval(() => {
      value += 4;
      setPercent(value);
      if (value >= 130) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  if (percent === null || percent >= 130) return null;
  return (
    <div aria-hidden className="pb-intro" data-done={percent >= 100}>
      <img src="/logo.svg" alt="" className="h-20 w-20" />
      <span className="pb-gold text-8xl font-black tabular-nums">{Math.min(percent, 100)}%</span>
    </div>
  );
}

/** Your latest transactions, running across the screen like a market ticker. */
export function Ticker({ transactions, money }: { transactions: any[]; money: (n: number) => string }) {
  const recent = transactions.slice(0, 10);
  if (!recent.length) return null;
  // enough copies to fill a wide screen; the strip moves by exactly half
  const half = Array.from({ length: Math.ceil(10 / recent.length) }, () => recent).flat();

  return (
    <div className="pb-ticker" aria-label="Recent transactions">
      <div className="pb-ticker-track">
        {[...half, ...half].map((t, i) => (
          <span key={i} aria-hidden={i >= recent.length} className="flex items-center gap-3 px-6">
            <span className="uppercase tracking-widest">{t.merchant}</span>
            <b className={t.type === "income" ? "text-emerald-700" : ""}>
              {t.type === "income" ? "▲" : "▼"} {money(Number(t.amount))}
            </b>
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
