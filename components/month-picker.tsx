"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** value and onChange use "YYYY-MM" */
export default function MonthPicker({ value, onChange }: { value: string; onChange: (month: string) => void }) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(2000);
  const ref = useRef<HTMLDivElement>(null);
  const [y, m] = value.split("-").map(Number);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const pick = (month: string) => {
    setOpen(false);
    if (month !== value) onChange(month);
  };
  const arrow = "rounded-lg p-2 text-[var(--accent)] hover:bg-[var(--surface-hover)]";

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        disabled={!value}
        aria-label="Month to view"
        aria-expanded={open}
        onClick={() => {
          setYear(y);
          setOpen(!open);
        }}
        className="flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 text-sm font-medium text-[var(--text-primary)] disabled:opacity-50 sm:w-[185px] sm:justify-between sm:px-4"
      >
        <span className="sm:hidden">{value ? `${MONTHS[m - 1]} ${y}` : "Month"}</span>
        <span className="hidden sm:inline">{value ? `${LONG[m - 1]} ${y}` : "Month"}</span>
        <CalendarDays size={16} className="text-[var(--accent)]" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[var(--border)] bg-[#16151e] p-3 shadow-2xl">
          <div className="flex items-center justify-between">
            <button type="button" aria-label="Previous year" onClick={() => setYear(year - 1)} className={arrow}>
              <ChevronLeft size={16} />
            </button>
            <span className="font-semibold text-[var(--text-primary)]">{year}</span>
            <button type="button" aria-label="Next year" onClick={() => setYear(year + 1)} className={arrow}>
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {MONTHS.map((name, i) => {
              const key = `${year}-${String(i + 1).padStart(2, "0")}`;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => pick(key)}
                  className={`rounded-lg py-2 text-sm ${
                    key === value
                      ? "bg-[var(--accent)] font-semibold text-[#15120a]"
                      : "text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => pick(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date()).slice(0, 7))} className="mt-2 w-full rounded-lg py-2 text-sm text-[var(--accent)] hover:bg-[var(--surface-hover)]">
            This month
          </button>
        </div>
      )}
    </div>
  );
}
