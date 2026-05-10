import Link from "next/link";
import { ArrowRight, Mail, Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 p-12 text-white lg:flex">
          <Logo />
          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Build a continuous learning culture.
            </h2>
            <p className="mt-4 max-w-md text-brand-50/90">
              Lumen centralizes onboarding, compliance training, video courses,
              quizzes and certifications — with the security and analytics your
              CIO and CISO expect.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "SSO with Microsoft Entra ID",
                "ISO 27001-aligned audit logs",
                "Encrypted video streaming",
                "Role-based access for HR, IT, L&D & Managers",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 text-[10px]">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-brand-50/70">
            © {new Date().getFullYear()} Lumen LMS
          </p>
        </div>

        <div className="flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden">
              <Logo />
            </div>
            <h1 className="mt-8 text-2xl font-semibold text-ink-900 dark:text-ink-50">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
              Sign in with your work account to continue learning.
            </p>

            <Link
              href="/dashboard"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-800 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800"
            >
              <svg viewBox="0 0 23 23" className="h-4 w-4">
                <path fill="#f25022" d="M1 1h10v10H1z" />
                <path fill="#00a4ef" d="M1 12h10v10H1z" />
                <path fill="#7fba00" d="M12 1h10v10H12z" />
                <path fill="#ffb900" d="M12 12h10v10H12z" />
              </svg>
              Continue with Microsoft 365
            </Link>

            <div className="my-6 flex items-center gap-3 text-xs uppercase text-ink-400">
              <span className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
              or sign in with email
              <span className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
            </div>

            <form action="/dashboard" className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-300">
                  Work email
                </span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <Input
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="pl-9"
                  />
                </div>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-300">
                  Password
                </span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <Input type="password" required placeholder="••••••••" className="pl-9" />
                </div>
              </label>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-ink-600 dark:text-ink-300">
                  <input type="checkbox" className="h-4 w-4 rounded border-ink-300 text-brand-500 focus:ring-brand-500" />
                  Keep me signed in
                </label>
                <Link href="#" className="font-medium text-brand-600 hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Sign in <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-8 text-center text-xs text-ink-500">
              Protected by ISO 27001-aligned controls. Sessions time out after
              30 minutes of inactivity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
