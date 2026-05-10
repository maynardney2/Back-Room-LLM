import {
  AlertTriangle,
  BookOpen,
  Download,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  CompletionsArea,
  CompliancePie,
  DepartmentBars,
  QuizScoreLine,
} from "@/components/charts/Charts";
import {
  adminStats,
  completionByMonth,
  departmentMetrics,
  quizPerformance,
  topLearners,
} from "@/lib/mockData";

export default function AdminOverview() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Operations overview"
        subtitle="Org-wide learning, compliance, and engagement at a glance."
        actions={
          <>
            <Button variant="outline">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button>
              <BookOpen className="h-4 w-4" /> New course
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total users" value={adminStats.totalUsers.toLocaleString()} delta="+24 this week" tone="brand" />
        <StatCard icon={GraduationCap} label="Completions / mo" value={adminStats.completionsThisMonth} delta="+9% MoM" tone="success" />
        <StatCard icon={ShieldCheck} label="Compliance rate" value={`${adminStats.complianceRate}%`} delta="+2.1%" tone="info" />
        <StatCard icon={AlertTriangle} label="Overdue assignments" value={adminStats.overdueAssignments} tone="warning" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-brand-500" /> Completions trend
              </CardTitle>
              <CardDescription>Last 6 months</CardDescription>
            </div>
            <Badge tone="success">+24% YoY</Badge>
          </CardHeader>
          <CardBody>
            <CompletionsArea data={completionByMonth} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance</CardTitle>
            <CardDescription>Org-wide mandatory training</CardDescription>
          </CardHeader>
          <CardBody className="relative">
            <CompliancePie rate={adminStats.complianceRate} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center pt-1">
              <div className="text-center">
                <p className="text-3xl font-bold text-ink-900 dark:text-ink-50">
                  {adminStats.complianceRate}%
                </p>
                <p className="text-xs text-ink-500">compliant</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Department performance</CardTitle>
            <CardDescription>Completion vs. overdue assignments</CardDescription>
          </CardHeader>
          <CardBody>
            <DepartmentBars data={departmentMetrics} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top learners</CardTitle>
            <CardDescription>This quarter</CardDescription>
          </CardHeader>
          <CardBody className="space-y-2">
            {topLearners.map((l, i) => (
              <div
                key={l.name}
                className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 dark:border-ink-800"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{l.name}</p>
                  <p className="text-xs text-ink-500">{l.dept}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{l.hours}h</p>
                  <p className="text-xs text-ink-500">{l.badges} badges</p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quiz performance</CardTitle>
            <CardDescription>Avg score & pass rate by course</CardDescription>
          </CardHeader>
          <CardBody>
            <QuizScoreLine data={quizPerformance} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s actions</CardTitle>
            <CardDescription>What needs your attention</CardDescription>
          </CardHeader>
          <CardBody className="space-y-3 text-sm">
            <Action title="47 overdue assignments" hint="Send a Teams nudge to managers" tone="danger" />
            <Action title="3 new course drafts awaiting review" hint="From the Security & HR teams" tone="info" />
            <Action title="12 certificates expiring in &lt; 30 days" hint="Auto-reminders queued" tone="warning" />
            <Action title="New user onboarding cohort starts Monday" hint="14 employees" tone="brand" />
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}

function Action({
  title,
  hint,
  tone,
}: {
  title: string;
  hint: string;
  tone: "brand" | "success" | "warning" | "danger" | "info";
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-ink-100 p-3 dark:border-ink-800">
      <Badge tone={tone}>•</Badge>
      <div className="flex-1">
        <p className="font-medium text-ink-900 dark:text-ink-50" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="text-xs text-ink-500">{hint}</p>
      </div>
      <Button size="sm" variant="outline">
        Review
      </Button>
    </div>
  );
}
