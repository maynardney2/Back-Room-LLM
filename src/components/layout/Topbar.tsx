"use client";
import { Bell, Menu, Search, ChevronDown } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { ThemeToggle } from "./ThemeToggle";
import { useMobileNav } from "./MobileNav";
import { currentUser, adminUser } from "@/lib/mockData";

export function Topbar({ variant = "employee" }: { variant?: "employee" | "admin" }) {
  const user = variant === "admin" ? adminUser : currentUser;
  const { toggle } = useMobileNav();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink-100 bg-white/80 px-4 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/80 lg:px-6">
      <button
        onClick={toggle}
        aria-label="Open navigation"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800 lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        <input
          type="search"
          placeholder={
            variant === "admin"
              ? "Search users, courses, reports…"
              : "Search courses, lessons, certifications…"
          }
          className="h-10 w-full rounded-xl border border-ink-200 bg-ink-50 pl-9 pr-3 text-sm placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-ink-800 dark:bg-ink-900 dark:focus:bg-ink-900"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <button className="relative grid h-9 w-9 place-items-center rounded-xl text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500" />
        </button>

        <button className="ml-2 flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-ink-100 dark:hover:bg-ink-800">
          <Avatar name={`${user.firstName} ${user.lastName}`} src={user.avatarUrl} size={32} />
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-medium leading-tight text-ink-900 dark:text-ink-50">
              {user.firstName} {user.lastName}
            </span>
            <span className="block text-xs text-ink-500">{user.jobTitle}</span>
          </span>
          <ChevronDown className="h-4 w-4 text-ink-400" />
        </button>
      </div>
    </header>
  );
}
