import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
          <path d="M12 2 3 7l9 5 9-5-9-5zm0 8L3 5v10l9 5 9-5V5l-9 5z" />
        </svg>
      </span>
      {!compact && (
        <span className="text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          Lumen<span className="text-brand-500">.</span>
        </span>
      )}
    </div>
  );
}
