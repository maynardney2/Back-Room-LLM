import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  tone = "brand",
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  delta?: string;
  tone?: "brand" | "success" | "warning" | "info";
}) {
  const tones = {
    brand: "bg-brand-100 text-brand-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    info: "bg-sky-100 text-sky-700",
  } as const;

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card dark:border-ink-800 dark:bg-ink-900">
      <div className="flex items-center justify-between">
        <span className={cn("grid h-10 w-10 place-items-center rounded-xl", tones[tone])}>
          <Icon className="h-5 w-5" />
        </span>
        {delta && (
          <span className="text-xs font-medium text-emerald-600">{delta}</span>
        )}
      </div>
      <p className="mt-4 text-3xl font-semibold text-ink-900 dark:text-ink-50">
        {value}
      </p>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{label}</p>
    </div>
  );
}
