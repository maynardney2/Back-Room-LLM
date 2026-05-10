import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-brand-50 to-white text-ink-900 dark:from-ink-950 dark:via-ink-900 dark:to-ink-950 dark:text-ink-50">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-ink-600 hover:text-ink-900 dark:text-ink-300">
            Sign in
          </Link>
          <Link href="/dashboard">
            <Button size="sm">
              Open dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            <Sparkles className="h-3.5 w-3.5" /> Enterprise L&amp;D, modernized
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight lg:text-6xl">
            One platform for <span className="text-brand-500">every</span> kind of
            employee learning.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-600 dark:text-ink-300">
            Onboarding, compliance, cybersecurity awareness, video courses,
            quizzes, certifications, and analytics — designed for modern
            companies of 300 to 2,000 people.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button size="lg">
                Try the employee portal <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="lg" variant="outline">
                See admin console
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Stat icon={ShieldCheck} value="92%" label="Compliance rate" />
            <Stat icon={Trophy} value="612" label="Completions / mo" />
            <Stat icon={Sparkles} value="1,284" label="Active learners" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/30 via-transparent to-brand-700/20 blur-3xl" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card dark:border-ink-800 dark:bg-ink-900">
            <div className="grid h-full grid-cols-12 gap-3 p-4">
              <div className="col-span-12 flex items-center gap-2 rounded-xl bg-ink-50 px-3 py-2 text-xs text-ink-500 dark:bg-ink-800">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="ml-3">lumen.acme.com / dashboard</span>
              </div>
              <div className="col-span-4 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 p-3 text-white">
                <p className="text-xs opacity-80">Compliance</p>
                <p className="mt-2 text-3xl font-bold">92%</p>
                <p className="mt-1 text-xs opacity-80">+4% MoM</p>
              </div>
              <div className="col-span-4 rounded-xl border border-ink-100 p-3 dark:border-ink-800">
                <p className="text-xs text-ink-500">Active learners</p>
                <p className="mt-2 text-3xl font-bold text-ink-900 dark:text-ink-50">1,191</p>
              </div>
              <div className="col-span-4 rounded-xl border border-ink-100 p-3 dark:border-ink-800">
                <p className="text-xs text-ink-500">Hours learned</p>
                <p className="mt-2 text-3xl font-bold text-ink-900 dark:text-ink-50">3,820</p>
              </div>
              <div className="col-span-12 rounded-xl border border-ink-100 p-3 dark:border-ink-800">
                <p className="mb-3 text-xs font-semibold uppercase text-ink-500">
                  Completions trend
                </p>
                <div className="flex h-24 items-end gap-2">
                  {[40, 56, 60, 48, 72, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-md bg-gradient-to-t from-brand-200 to-brand-500"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl border-t border-ink-100 px-6 py-8 text-sm text-ink-500 dark:border-ink-800">
        © {new Date().getFullYear()} Lumen LMS — built for modern teams.
      </footer>
    </div>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white/70 p-4 backdrop-blur dark:border-ink-800 dark:bg-ink-900/70">
      <Icon className="h-5 w-5 text-brand-500" />
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-xs text-ink-500">{label}</p>
    </div>
  );
}
