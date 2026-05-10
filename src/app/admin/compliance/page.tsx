import { ShieldCheck, AlertTriangle, FileSearch } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/dashboard/StatCard";
import { CompliancePie } from "@/components/charts/Charts";

const COMPLIANCE_COURSES = [
  { name: "Cybersecurity Awareness 2025", required: 1284, completed: 1192, overdue: 47 },
  { name: "Data Privacy Essentials",      required: 1284, completed: 1108, overdue: 32 },
  { name: "ISO 27001 Awareness",          required: 1284, completed: 1031, overdue: 78 },
  { name: "Acceptable Use Policy",        required: 1284, completed: 1244, overdue: 8  },
  { name: "Workplace Conduct",            required: 1284, completed: 1209, overdue: 19 },
];

const AUDIT_LOG = [
  { ts: "10 May 14:02", user: "jordan.patel@acme.com", action: "course.publish", target: "Cybersecurity 2025" },
  { ts: "10 May 13:41", user: "system",                action: "certificate.issue", target: "Maya Chen — IT Onboarding" },
  { ts: "10 May 13:18", user: "alex.reyes@acme.com",   action: "user.login (SSO)",   target: "Microsoft Entra ID" },
  { ts: "10 May 12:54", user: "aiko.tanaka@acme.com",  action: "user.role.change",   target: "noah@acme.com → MANAGER" },
  { ts: "10 May 11:30", user: "system",                action: "notification.email", target: "Overdue reminder · 47 users" },
];

export default function CompliancePage() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Compliance"
        subtitle="Track mandatory training, audit logs, and regulatory readiness."
        actions={<Button variant="outline">Generate audit report</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ShieldCheck} label="Org compliance" value="92%" tone="success" delta="+2%" />
        <StatCard icon={AlertTriangle} label="Overdue" value="184" tone="warning" />
        <StatCard icon={FileSearch} label="Audit events / mo" value="12,847" tone="info" />
        <StatCard icon={ShieldCheck} label="Frameworks aligned" value="4" tone="brand" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Org-wide compliance</CardTitle>
            <CardDescription>Mandatory training rate</CardDescription>
          </CardHeader>
          <CardBody className="relative">
            <CompliancePie rate={92} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="text-3xl font-bold">92%</p>
                <p className="text-xs text-ink-500">compliant</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              <Badge tone="brand">ISO 27001</Badge>
              <Badge tone="brand">GDPR</Badge>
              <Badge tone="brand">SOC 2</Badge>
              <Badge tone="brand">HIPAA</Badge>
            </div>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Mandatory courses</CardTitle>
            <CardDescription>Per-course completion vs. overdue</CardDescription>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-left text-xs uppercase text-ink-500">
                  <tr>
                    <th className="px-3 py-2">Course</th>
                    <th className="px-3 py-2">Required</th>
                    <th className="px-3 py-2">Completed</th>
                    <th className="px-3 py-2">Overdue</th>
                    <th className="px-3 py-2">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
                  {COMPLIANCE_COURSES.map((c) => {
                    const rate = Math.round((c.completed / c.required) * 100);
                    return (
                      <tr key={c.name}>
                        <td className="px-3 py-3 font-medium text-ink-900 dark:text-ink-50">{c.name}</td>
                        <td className="px-3 py-3 text-ink-700 dark:text-ink-200">{c.required}</td>
                        <td className="px-3 py-3 text-ink-700 dark:text-ink-200">{c.completed}</td>
                        <td className="px-3 py-3">
                          <Badge tone={c.overdue > 50 ? "danger" : c.overdue > 20 ? "warning" : "success"}>
                            {c.overdue}
                          </Badge>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
                              <div
                                className="h-full bg-gradient-to-r from-brand-500 to-brand-600"
                                style={{ width: `${rate}%` }}
                              />
                            </div>
                            <span className="text-xs">{rate}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Audit log</CardTitle>
          <CardDescription>Immutable record of system actions for ISO 27001 / SOC 2.</CardDescription>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-xs uppercase text-ink-500">
                <tr>
                  <th className="px-3 py-2">Timestamp</th>
                  <th className="px-3 py-2">Actor</th>
                  <th className="px-3 py-2">Action</th>
                  <th className="px-3 py-2">Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100 font-mono text-xs dark:divide-ink-800">
                {AUDIT_LOG.map((row, i) => (
                  <tr key={i}>
                    <td className="px-3 py-3 text-ink-500">{row.ts}</td>
                    <td className="px-3 py-3 text-ink-900 dark:text-ink-50">{row.user}</td>
                    <td className="px-3 py-3 text-brand-600">{row.action}</td>
                    <td className="px-3 py-3 text-ink-700 dark:text-ink-200">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
