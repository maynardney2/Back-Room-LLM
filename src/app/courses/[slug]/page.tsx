import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  FileText,
  Play,
  PlayCircle,
  Star,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { courses, enrollments, getCourse } from "@/lib/mockData";
import { formatDuration } from "@/lib/utils";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = getCourse(params.slug);
  if (!course) return notFound();
  const enrollment = enrollments.find((e) => e.courseId === course.id);
  const totalLessons = course.modules.reduce((s, m) => s + m.lessons.length, 0);

  return (
    <AppShell>
      <Link
        href="/courses"
        className="mb-4 inline-block text-sm text-ink-500 hover:text-ink-900 dark:hover:text-ink-100"
      >
        ← Back to library
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
            <button className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-white/90 text-brand-600 shadow-glow transition hover:scale-105">
              <Play className="h-7 w-7" fill="currentColor" />
            </button>
            <div className="absolute left-4 top-4 flex gap-2">
              {course.isMandatory && <Badge tone="brand">Mandatory</Badge>}
              {course.isCompliance && <Badge tone="warning">Compliance</Badge>}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink-500">
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 text-amber-500" /> {course.rating.toFixed(1)} rating
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-4 w-4" /> {course.enrolled} enrolled
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" /> {formatDuration(course.durationMinutes)}
            </span>
            <span>By {course.author}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 dark:text-ink-50">
            {course.title}
          </h1>
          <p className="mt-2 max-w-2xl text-ink-600 dark:text-ink-300">{course.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {course.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          <h2 className="mt-10 text-xl font-semibold text-ink-900 dark:text-ink-50">
            Course content
          </h2>
          <p className="text-sm text-ink-500">
            {course.modules.length} modules · {totalLessons} lessons
          </p>

          <div className="mt-4 space-y-3">
            {course.modules.map((m, i) => (
              <Card key={m.id}>
                <CardHeader>
                  <CardTitle>
                    Module {i + 1}: {m.title}
                  </CardTitle>
                </CardHeader>
                <CardBody className="divide-y divide-ink-100 dark:divide-ink-800">
                  {m.lessons.map((lesson) => (
                    <Link
                      key={lesson.id}
                      href={`/learn/${course.slug}/${lesson.id}`}
                      className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                        {lesson.type === "VIDEO" || lesson.type === "EMBED" ? (
                          <PlayCircle className="h-5 w-5" />
                        ) : lesson.type === "QUIZ" ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <FileText className="h-5 w-5" />
                        )}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-ink-900 dark:text-ink-50">
                          {lesson.title}
                        </p>
                        <p className="text-xs text-ink-500">
                          {lesson.type.toLowerCase()} ·{" "}
                          {Math.round(lesson.durationSeconds / 60)} min
                          {lesson.preventSkip && " · no-skip"}
                        </p>
                      </div>
                      <Badge tone="default">{lesson.type}</Badge>
                    </Link>
                  ))}
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <Card>
            <CardBody>
              {enrollment ? (
                <>
                  <p className="text-xs font-semibold uppercase text-ink-500">Your progress</p>
                  <p className="mt-1 text-3xl font-bold text-ink-900 dark:text-ink-50">
                    {enrollment.progress}%
                  </p>
                  <Progress value={enrollment.progress} className="mt-3" />
                  <Link href={`/learn/${course.slug}/${course.modules[0].lessons[0].id}`}>
                    <Button className="mt-4 w-full" size="lg">
                      <Play className="h-4 w-4" /> Continue learning
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase text-ink-500">Not enrolled</p>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                    Enroll now to track progress and earn a certificate.
                  </p>
                  <Button className="mt-4 w-full" size="lg">
                    Enroll for free
                  </Button>
                </>
              )}

              <ul className="mt-6 space-y-3 text-sm text-ink-600 dark:text-ink-300">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Resume on any device</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Captions & playback speed</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Auto certificate on pass</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Manager-visible reporting</li>
              </ul>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What you&apos;ll learn</CardTitle>
            </CardHeader>
            <CardBody className="space-y-2 text-sm text-ink-600 dark:text-ink-300">
              <p>• Recognize the most common phishing tactics in 2025</p>
              <p>• Apply MFA and password best practices</p>
              <p>• Report incidents through the right channels</p>
              <p>• Demonstrate awareness via the final assessment</p>
            </CardBody>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
