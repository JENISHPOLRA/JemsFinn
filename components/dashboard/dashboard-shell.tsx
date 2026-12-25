"use client";

import LogoutButton from "@/components/logout-button";
import { House, ReceiptText,  Tags, Download, Upload, Settings, ChevronDown,
  Ellipsis, Wallet } from "lucide-react";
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

export function DashboardHeader(props: any) {
  const current = useActiveSection();

  const [otherOpen, setOtherOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const otherRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (otherRef.current && !otherRef.current.contains(target)) {
        setOtherOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    setOtherOpen(false);
    setProfileOpen(false);
  }, [current]);

  const {
    finalizedTotalSaving = 0,
    money = (value: number) => value.toString(),
  } = props;

  
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--surface)]/95 px-4 py-3 backdrop-blur-xl sm:px-7 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">

        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-secondary)] text-2xl">
            🐻‍❄️
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              Polarbear
            </h1>
            <p className="text-[11px] tracking-wide text-[var(--text-muted)]">
              PERSONAL FINANCE
            </p>
          </div>
        </Link>

        <nav className="order-3 flex w-full items-center gap-1 overflow-visible lg:order-none lg:w-auto">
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
          <input
            type="month"
            aria-label="Month to view"
            value={props.selectedMonth ? props.selectedMonth.slice(0, 7) : ""}
            disabled={!props.selectedMonth}
            onChange={(e) => e.target.value && props.onMonthChange(e.target.value)}
            className="h-11 w-[185px] shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] [color-scheme:dark] disabled:opacity-50"
          />

          <div className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 sm:flex">
            <Wallet size={17} className="text-[var(--accent)]" />
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Total saving</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">{money(finalizedTotalSaving)}</span>
          </div>

          <div ref={profileRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setProfileOpen((open) => !open)}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            >
              P
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-60 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl">
                <div className="border-b border-[var(--border-soft)] px-3 py-3">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    My Account
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Manage your preferences
                  </p>
                </div>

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
        </div>

      </div>
    </header>
  );
}
