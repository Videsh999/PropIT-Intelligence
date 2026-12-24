"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarDays,
  Database,
  MapPinned,
  Moon,
  Radar,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react";
import { LAST_VERIFIED_SCAN } from "@/lib/types";
import { useTheme } from "@/components/theme-provider";

const NAV = [
  { href: "/", label: "Hot Topics", icon: Radar },
  { href: "/corridors", label: "Corridors", icon: MapPinned },
  { href: "/daily-log", label: "Daily Log", icon: CalendarDays },
  { href: "/watchlist", label: "Watchlist", icon: Users },
  { href: "/export", label: "Export", icon: Database },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-full bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-[11px] font-semibold tracking-[0.18em] text-bg">
              PI
            </span>
            <span className="min-w-0">
              <span className="block truncate font-serif text-lg leading-none tracking-tight">
                PropIT Intelligence
              </span>
              <span className="mt-1 block truncate text-[11px] uppercase tracking-[0.16em] text-muted">
                Hyderabad Market Desk
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition ${
                    active
                      ? "bg-ink text-bg"
                      : "text-inksoft hover:bg-mutedbg hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-inksoft xl:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Read-Only Intelligence Desk
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-inksoft transition hover:text-ink"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
        <div className="border-t border-line/70 px-4 py-2 text-[11px] text-muted sm:px-6 lg:hidden">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5" />
            Last verified scan {LAST_VERIFIED_SCAN}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:pb-10">
        {children}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-elevated/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-5">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 py-2.5 text-[10px] ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
