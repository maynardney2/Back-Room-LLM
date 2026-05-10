import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock3,
  Flame,
  Megaphone,
  Sparkles,
  Trophy,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { CourseCard } from "@/components/course/CourseCard";
import { Card, CardBody, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Button } from "@/components/ui/Button";
import {
  announcements,
  certificates,
  courses,
  currentUser,
  enrollments,
  getCourse,
  learningPaths,
} from "@/lib/mockData";
import { formatDate, relativeDays } from "@/lib/utils";

export default function EmployeeDashboard() {
  const inProgress = enrollments.filter((e) => e.status === "IN_PROGRESS");
  const assigned = enrollments.filter((e) => e.status === "ASSIGNED");
  const completed = enrollments.filter((e) => e.status === "COMPLETED");
  const overall =
    Math.round(
      enrollments.reduce((s, e) => s + e.progress, 0) / Math.max(enrollments.length, 1),
    ) || 0;

  const recommended = courses.filter((c) => !enrollments.some((e) => e.courseId === c.id)).slice(0, 3);

  return (
    <AppShell>
      <PageHeader
        title={`Welcome back, ${currentUser.firstName}`}
        subtitle="Here's what's on your learning plate today."
        actions={
          <Link href="/courses">
            <Button>
              <BookOpen className="h-4 w-4" /> Browse catalog
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Assigned courses" value={enrollments.length} tone="brand" />
        <StatCard icon={Clock3} label="In progress" value={inProgress.length} tone="info" />
        <StatCard icon={Trophy} label="Completed" value={completed.length} tone="success" delta="+1 this week" />
        <StatCard icon={Award} label="Certificates" value={certificates.length} tone="warning" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-start justify-between">
            <div>
              <CardTitle>Continue learning</CardTitle>
              <CardDescription>Pick up where you left off.</CardDescription>
            </div>
            <Badge tone="brand">{overall}% overall</Badge>
          </CardHeader>
          <CardBody className="space-y-4">
            {inProgress.length === 0 && (
              <p className="text-sm text-ink-500">You have nothing in progress. Browse the catalog to get started.</p>
            )}
            {inProgress.map((e) => {
              const course = getCourse(e.courseId)!;
              return (
                <Link
                  key={e.id}
                  href={`/courses/${course.slug}`}
                  className="flex items-center gap-4 rounded-xl border border-ink-100 p-3 transition hover:border-brand-300 hover:bg-brand-50/50 dark:border-ink-800 dark:hover:bg-brand-900/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={course.thumbnail} alt="" className="h-16 w-24 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-ink-900 dark:text-ink-50">{course.title}</p>
                      {course.isMandatory && <Badge tone="brand">Mandatory</Badge>}
                    </div>
                    <p className="text-xs text-ink-500">
                      {course.category} ·{" "}
                      {e.dueDate ? <span>{relativeDays(e.dueDate)}</span> : "no deadline"}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <Progress value={e.progress} className="flex-1" />
                      <span className="text-xs font-medium text-ink-700 dark:text-ink-200">
                        {e.progress}%
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming deadlines</CardTitle>
            <CardDescription>Don&apos;t fall behind on required training.</CardDescription>
          </CardHeader>
          <CardBody className="space-y-3">
            {assigned
              .filter((e) => e.dueDate)
              .map((e) => {
                const course = getCourse(e.courseId)!;
                const overdue = new Date(e.dueDate!).getTime() < Date.now();
                return (
                  <div
                    key={e.id}
                    className="flex items-start gap-3 rounded-xl bg-ink-50 p-3 dark:bg-ink-800/50"
                  >
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${overdue ? "bg-red-500" : "bg-brand-500"}`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ink-900 dark:text-ink-50">
                        {course.title}
                      </p>
                      <p className="text-xs text-ink-500">{formatDate(e.dueDate)}</p>
                    </div>
                    <Badge tone={overdue ? "danger" : "warning"}>{relativeDays(e.dueDate!)}</Badge>
                  </div>
                );
              })}
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-brand-500" /> Announcements
            </CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            {announcements.map((a) => (
              <div key={a.id}>
                <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{a.title}</p>
                <p className="mt-1 text-sm text-ink-500">{a.body}</p>
                <p className="mt-1 text-xs text-ink-400">{formatDate(a.postedAt)}</p>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-brand-500" /> Streak & badges
            </CardTitle>
            <CardDescription>Keep your momentum going.</CardDescription>
          </CardHeader>
          <CardBody>
            <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white">
              <div>
                <p className="text-3xl font-bold">12 days</p>
                <p className="text-xs opacity-80">Current learning streak</p>
              </div>
              <Flame className="h-10 w-10 opacity-80" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {["Fast Learner", "Compliance Pro", "Top 10%"].map((b) => (
                <div
                  key={b}
                  className="rounded-xl border border-ink-100 p-3 dark:border-ink-800"
                >
                  <Award className="mx-auto h-6 w-6 text-brand-500" />
                  <p className="mt-1 text-[11px] font-medium text-ink-700 dark:text-ink-200">
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your learning paths</CardTitle>
          </CardHeader>
          <CardBody className="space-y-3">
            {learningPaths.slice(0, 3).map((p) => (
              <Link
                key={p.id}
                href="/learning-paths"
                className="block rounded-xl border border-ink-100 p-3 hover:border-brand-300 hover:bg-brand-50/40 dark:border-ink-800 dark:hover:bg-brand-900/10"
              >
                <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{p.title}</p>
                <p className="text-xs text-ink-500">{p.audience}</p>
                <Progress value={p.progress} className="mt-2" />
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink-900 dark:text-ink-50">
            <Sparkles className="mr-2 inline h-4 w-4 text-brand-500" />
            Recommended for you
          </h2>
          <Link href="/courses" className="text-sm font-medium text-brand-600 hover:underline">
            See all →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
