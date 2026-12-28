"use client";

import { FEATURES } from "@/lib/features";
import { wrappedMonth } from "@/components/wow/wow";

import TodayExpense from "@/components/today-expense";
import MonthPicker from "@/components/month-picker";
import LogoutButton from "@/components/logout-button";
import { House, ReceiptText,  Tags, Download, Upload, Settings, ChevronDown,
  Ellipsis, Wallet, Plus, Repeat } from "lucide-react";
import { useActiveSection } from "@/components/page-sections";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const navigation = [
  { name: "Overview", icon: House, href: "/#overview" },
  { name: "Transactions", icon: ReceiptText, href: "/#transactions" },
];

const otherNavigation = [
  { name: "Categories", icon: Tags, href: "/categories" },
  { name: "Import", icon: Upload, href: "/import" },
  { name: "Export", icon: Download, href: "/export" },
];

export function DashboardSidebar(_props: any) {
  return null;
}

function lastMonth() {
  return new Date(new Date().getFullYear(), new Date().getMonth() - 1, 15).toLocaleDateString("en-CA").slice(0, 7);
}

function ProfileMenu({ mobile = false, totalSaving }: { mobile?: boolean; totalSaving?: string }) {
  const [otherOpen, setOtherOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (!profileRef.current?.contains(event.target as Node)) {
        setProfileOpen(false);
        setOtherOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  return (
    <div ref={profileRef} className={mobile ? "flex flex-1 justify-center" : "relative shrink-0"}>
      <button
        type="button"
        onClick={() => setProfileOpen((open) => !open)}
        aria-label="Open profile menu"
        aria-expanded={profileOpen}
        className={`flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${mobile ? "h-9 w-9 active:scale-90" : "h-10 w-10"}`}
      >
        P
      </button>

            {profileOpen && (
              <div className={`absolute right-0 z-50 w-60 border border-[var(--border)] p-2 text-left shadow-2xl ${mobile ? "bottom-full mb-3 rounded-[20px] bg-[#16151e]" : "top-full mt-3 rounded-2xl bg-[var(--surface)]"}`}>
                <div className="border-b border-[var(--border-soft)] px-3 py-3">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    My Account
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Manage your preferences
                  </p>
                </div>

                {totalSaving !== undefined && (
                  <div className="mx-1 my-2 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] px-3 py-3">
                    <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      <Wallet size={16} className="text-[var(--accent)]" />
                      Total saving
                    </span>
                    <span className="text-base font-bold text-[var(--text-primary)]">{totalSaving}</span>
                  </div>
                )}

                {FEATURES.wrapped && (FEATURES.wrappedTest || wrappedMonth()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      window.dispatchEvent(new CustomEvent("pb:wrapped", { detail: wrappedMonth() ?? lastMonth() }));
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--accent)]"
                  >
                    ✨ Monthly Wrapped
                  </button>
                )}
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <button
                  type="button"
                  onClick={() => setOtherOpen((open) => !open)}
                  aria-expanded={otherOpen}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                >
                  <Ellipsis size={18} />
                  Other
                  <ChevronDown size={15} className={`ml-auto transition-transform ${otherOpen ? "rotate-180" : ""}`} />
                </button>

                {otherOpen && FEATURES.subscriptions && (
                  <button
                    type="button"
                    onClick={() => { setProfileOpen(false); window.dispatchEvent(new Event("pb:subs")); }}
                    className="flex w-full items-center gap-3 rounded-xl py-2.5 pl-9 pr-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                  >
                    <Repeat size={16} />
                    Subscriptions
                  </button>
                )}

                {otherOpen &&
                  otherNavigation.map(({ name, href, icon: Icon }) => (
                    <Link
                      key={name}
                      href={href}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 rounded-xl py-2.5 pl-9 pr-3 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                    >
                      <Icon size={16} />
                      {name}
                    </Link>
                  ))}

                <div className="mt-1 border-t border-[var(--border-soft)] pt-2">
                  <div className="rounded-xl px-1 py-1 hover:bg-[var(--surface-hover)]">
                    <LogoutButton />
                  </div>
                </div>
              </div>
            )}
    </div>
  );
}

export function DashboardHeader(props: any) {
  const current = useActiveSection();

  const {
    finalizedTotalSaving = 0,
    money = (value: number) => value.toString(),
  } = props;
  const month = props.selectedMonth ? props.selectedMonth.slice(0, 7) : "";

  
  return (
    <>
    <header className="relative z-40 hidden md:block md:sticky md:top-0 border-b border-[var(--border-soft)] bg-[var(--surface)]/95 px-4 py-3 backdrop-blur-xl sm:px-7 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 md:flex-wrap">

        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-secondary)] text-2xl">
            🐻‍❄️
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              Polarbear
            </h1>
            <p className="whitespace-nowrap text-[10px] text-[var(--text-muted)] sm:text-[11px] sm:tracking-wide">
              PERSONAL FINANCE
            </p>
          </div>
        </Link>

        <nav className="order-3 hidden w-full items-center gap-1 overflow-visible md:flex lg:order-none lg:w-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.href === `/#${current}`;

            return (
              <Link
                key={item.name}
                title={item.name}
                href={item.href}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] shadow-sm"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span className="sr-only">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
          <TodayExpense transactions={props.transactions ?? []} className="hidden h-11 bg-[var(--surface-secondary)] md:flex" />

          <div className="hidden md:block">
            <MonthPicker value={month} onChange={props.onMonthChange} />
          </div>

          <div className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 sm:flex">
            <Wallet size={17} className="text-[var(--accent)]" />
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Total saving</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">{money(finalizedTotalSaving)}</span>
          </div>

          <div className="hidden md:block">
            <ProfileMenu key={current} />
          </div>
        </div>

      </div>
    </header>

    {/* phones only: floating glass bar */}
    <nav
      aria-label="Quick actions"
      className="pb-tabbar fixed inset-x-5 bottom-[max(env(safe-area-inset-bottom),12px)] z-40 mx-auto flex h-16 max-w-md items-center rounded-full border border-white/15 bg-[#16151e]/55 px-2 shadow-[0_10px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
    >
      <MonthPicker compact value={month} onChange={props.onMonthChange} />

      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={() => props.setShowAddTransaction(true)}
          aria-label="Add transaction"
          className="flex h-11 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[#15120a] transition active:scale-90"
        >
          <Plus size={26} />
        </button>
      </div>

      <ProfileMenu key={current} mobile totalSaving={money(finalizedTotalSaving)} />
    </nav>
    </>
  );
}
