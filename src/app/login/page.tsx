import Link from "next/link";
import { Suspense } from "react";
import { Mail, Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Input } from "@/components/ui/Input";
import { LoginForm } from "@/components/auth/LoginForm";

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

            <Suspense fallback={null}>
              <LoginForm
                emailField={
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-300">
                      Work email
                    </span>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                      <Input
                        type="email"
                        name="email"
                        required
                        placeholder="admin@acme.com"
                        className="pl-9"
                      />
                    </div>
                  </label>
                }
                passwordField={
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-300">
                      Password
                    </span>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                      <Input
                        type="password"
                        name="password"
                        required
                        placeholder="Welcome1!"
                        className="pl-9"
                      />
                    </div>
                  </label>
                }
              />
            </Suspense>

            <p className="mt-8 text-center text-xs text-ink-500">
              Protected by ISO 27001-aligned controls. Sessions time out after
              30 minutes of inactivity.
            </p>
            <p className="mt-2 text-center text-xs text-ink-400">
              Try the demo:{" "}
              <Link href="/dashboard" className="font-medium text-brand-600 hover:underline">
                skip to employee dashboard
              </Link>{" "}
              or{" "}
              <Link href="/admin" className="font-medium text-brand-600 hover:underline">
                admin console
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
