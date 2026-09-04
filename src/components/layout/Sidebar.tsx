"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Library,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Bell,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useMobileNav } from "./MobileNav";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const employeeNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Course Library", icon: Library },
  { href: "/learning-paths", label: "Learning Paths", icon: GraduationCap },
  { href: "/certificates", label: "Certificates", icon: Award },
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: "3" },
];

const adminNav: NavItem[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/compliance", label: "Compliance", icon: ShieldCheck },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ variant = "employee" }: { variant?: "employee" | "admin" }) {
  const pathname = usePathname();
  const { open, setOpen } = useMobileNav();
  const items = variant === "admin" ? adminNav : employeeNav;

  const nav = (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
        {variant === "admin" ? "Administration" : "Learn"}
      </p>
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname?.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
              active
                ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                : "text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800",
            )}
          >
            <Icon className={cn("h-4 w-4", active && "text-brand-500")} />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-bold text-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}

      {variant === "employee" && (
        <>
          <p className="mt-6 px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
            Workspace
          </p>
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
          >
            <Settings className="h-4 w-4" />
            <span>Switch to Admin</span>
          </Link>
        </>
      )}
    </nav>
  );

  const promo = (
    <div className="border-t border-ink-100 p-4 dark:border-ink-800">
      <div className="rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
          Pro tip
        </p>
        <p className="mt-1 text-sm font-medium leading-snug">
          Earn the &ldquo;Security Sentinel&rdquo; badge by completing all 2025
          cybersecurity courses.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 shrink-0 flex-col border-r border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-950 lg:flex">
        <div className="flex h-16 items-center border-b border-ink-100 px-5 dark:border-ink-800">
          <Link href={variant === "admin" ? "/admin" : "/dashboard"}>
            <Logo />
          </Link>
        </div>
        {nav}
        {promo}
      </aside>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-ink-100 bg-white shadow-2xl transition-transform duration-200 dark:border-ink-800 dark:bg-ink-950",
            open ? "translate-x-0" : "-translate-x-full",
          )}
          role="dialog"
          aria-label="Navigation"
        >
          <div className="flex h-16 items-center justify-between border-b border-ink-100 px-5 dark:border-ink-800">
            <Link href={variant === "admin" ? "/admin" : "/dashboard"} onClick={() => setOpen(false)}>
              <Logo />
            </Link>
            <button
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-xl text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {nav}
          {promo}
        </aside>
      </div>
    </>
  );
}
