import Link from "next/link";
import { ChevronRight, GraduationCap, MapPin } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { courses, learningPaths } from "@/lib/mockData";

export default function LearningPathsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Learning Paths"
        subtitle="Curated journeys for onboarding, compliance, leadership and career growth."
      />

      <div className="space-y-5">
        {learningPaths.map((path) => (
          <Card key={path.id}>
            <CardHeader className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase text-brand-600">
                  <MapPin className="h-3.5 w-3.5" />
                  {path.audience}
                </div>
                <CardTitle className="mt-1 flex items-center gap-2 text-xl">
                  <GraduationCap className="h-5 w-5 text-brand-500" />
                  {path.title}
                </CardTitle>
                <CardDescription className="mt-1 max-w-2xl">{path.description}</CardDescription>
              </div>
              <Badge tone="brand">{path.progress}% complete</Badge>
            </CardHeader>
            <CardBody>
              <Progress value={path.progress} className="mb-5" />
              <ol className="space-y-2">
                {path.courseIds.map((cid, i) => {
                  const c = courses.find((x) => x.id === cid);
                  if (!c) return null;
                  const done = i < Math.floor((path.progress / 100) * path.courseIds.length);
                  return (
                    <li key={cid}>
                      <Link
                        href={`/courses/${c.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 transition hover:border-brand-300 hover:bg-brand-50/40 dark:border-ink-800 dark:hover:bg-brand-900/10"
                      >
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${
                            done
                              ? "bg-emerald-500 text-white"
                              : "bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200"
                          }`}
                        >
                          {done ? "✓" : i + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{c.title}</p>
                          <p className="text-xs text-ink-500">
                            {c.category} · {c.durationMinutes} minutes
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-ink-400" />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </CardBody>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
