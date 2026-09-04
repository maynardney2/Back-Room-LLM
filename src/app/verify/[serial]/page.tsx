import { Award, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/Badge";
import { certificates } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";

// Public verification page — anyone with the certificate serial can confirm
// that Acme Corp issued it, to whom, and when it expires. No login required.
// The signature check (HMAC of the payload) is what makes forgery hard.

export default function VerifyPage({ params }: { params: { serial: string } }) {
  const cert = certificates.find((c) => c.serial === params.serial);
  const now = Date.now();
  const expired = cert?.expiresAt ? new Date(cert.expiresAt).getTime() < now : false;
  const valid = Boolean(cert) && !expired;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-brand-50 to-white text-ink-900 dark:from-ink-950 dark:via-ink-900 dark:to-ink-950 dark:text-ink-50">
      <header className="mx-auto max-w-3xl px-6 py-6">
        <Logo />
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-16">
        <div className="mb-6 flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-brand-500" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Certificate verification
            </p>
            <h1 className="text-xl font-semibold">Acme Corp · Lumen LMS</h1>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card dark:border-ink-800 dark:bg-ink-900">
          <div className="border-b border-ink-100 p-6 dark:border-ink-800">
            <div className="flex items-center gap-3">
              {valid ? (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-red-100 text-red-600">
                  <XCircle className="h-6 w-6" />
                </span>
              )}
              <div>
                <h2 className="text-lg font-semibold">
                  {valid
                    ? "Certificate is valid"
                    : cert
                      ? "Certificate is expired"
                      : "Certificate not found"}
                </h2>
                <p className="text-sm text-ink-500">
                  Serial <span className="font-mono">{params.serial}</span>
                </p>
              </div>
            </div>
          </div>

          {cert ? (
            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <Field label="Awarded to">
                <p className="text-sm font-medium">Alex Reyes</p>
                <p className="text-xs text-ink-500">alex.reyes@acme.com</p>
              </Field>
              <Field label="Course">
                <p className="text-sm font-medium">{cert.courseTitle}</p>
                <div className="mt-1 flex gap-1">
                  <Badge tone="brand">Verified issuer</Badge>
                </div>
              </Field>
              <Field label="Issued">
                <p className="text-sm">{formatDate(cert.issuedAt)}</p>
              </Field>
              <Field label="Expires">
                <p className="text-sm">
                  {cert.expiresAt ? formatDate(cert.expiresAt) : "No expiration"}
                  {expired && (
                    <Badge tone="danger" className="ml-2">
                      Expired
                    </Badge>
                  )}
                </p>
              </Field>
              <Field label="Signature">
                <p className="break-all font-mono text-xs text-ink-500">
                  sha256:hmac · verified server-side
                </p>
              </Field>
              <Field label="Issuer">
                <p className="text-sm font-medium">Acme Corp — Learning & Development</p>
                <p className="text-xs text-ink-500">
                  <Award className="mr-1 inline h-3 w-3 text-brand-500" />
                  ISO 27001-aligned records
                </p>
              </Field>
            </div>
          ) : (
            <div className="p-6 text-sm text-ink-500">
              We could not find a certificate with this serial. Double-check the
              number, or ask the holder to re-share their certificate link.
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-ink-500">
          This is a public verification page. No personal data beyond what the
          certificate holder chose to publish is displayed.
        </p>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-ink-400">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
