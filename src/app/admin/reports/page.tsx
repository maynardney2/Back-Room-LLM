import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  CompletionsArea,
  DepartmentBars,
  QuizScoreLine,
} from "@/components/charts/Charts";
import {
  completionByMonth,
  departmentMetrics,
  quizPerformance,
} from "@/lib/mockData";

const REPORTS = [
  { name: "Completion rates by department",   format: "XLSX", updated: "Today, 09:14" },
  { name: "Compliance gaps — mandatory only", format: "PDF",  updated: "Today, 08:02" },
  { name: "Training hours by user",           format: "CSV",  updated: "Yesterday" },
  { name: "Quiz performance — last 90 days",  format: "XLSX", updated: "Yesterday" },
  { name: "Certificate issuance log",         format: "CSV",  updated: "2 days ago" },
];

export default function ReportsPage() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Reports & analytics"
        subtitle="Self-serve insights and scheduled exports for HR, IT and managers."
        actions={
          <>
            <Button variant="outline">
              <FileSpreadsheet className="h-4 w-4" /> Export Excel
            </Button>
            <Button>
              <FileText className="h-4 w-4" /> Export PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Completions trend</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardBody>
            <CompletionsArea data={completionByMonth} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Department performance</CardTitle>
            <CardDescription>Completion vs. overdue</CardDescription>
          </CardHeader>
          <CardBody>
            <DepartmentBars data={departmentMetrics} />
          </CardBody>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quiz performance</CardTitle>
            <CardDescription>Avg score & pass rate by course</CardDescription>
          </CardHeader>
          <CardBody>
            <QuizScoreLine data={quizPerformance} />
          </CardBody>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Saved reports</CardTitle>
          <CardDescription>Pre-configured exports — schedule weekly digests via email.</CardDescription>
        </CardHeader>
        <CardBody>
          <div className="divide-y divide-ink-100 dark:divide-ink-800">
            {REPORTS.map((r) => (
              <div key={r.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <FileText className="h-5 w-5 text-brand-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{r.name}</p>
                  <p className="text-xs text-ink-500">Last updated {r.updated} · {r.format}</p>
                </div>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4" /> Download
                </Button>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
