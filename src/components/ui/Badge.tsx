import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Tone = "default" | "brand" | "success" | "warning" | "danger" | "info";

const tones: Record<Tone, string> = {
  default: "bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200",
  brand:   "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  danger:  "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  info:    "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
};

interface Props extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Badge({ tone = "default", className, ...rest }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
}
