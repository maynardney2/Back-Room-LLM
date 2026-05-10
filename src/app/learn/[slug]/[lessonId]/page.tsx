import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronLeft, FileText, PlayCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { VideoPlayer } from "@/components/course/VideoPlayer";
import { courses, getCourse } from "@/lib/mockData";

export default function LessonPlayerPage({
  params,
}: {
  params: { slug: string; lessonId: string };
}) {
  const course = getCourse(params.slug);
  if (!course) return notFound();

  const flatLessons = course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleTitle: m.title })),
  );
  const idx = flatLessons.findIndex((l) => l.id === params.lessonId);
  const lesson = flatLessons[idx];
  if (!lesson) return notFound();
  const next = flatLessons[idx + 1];
  const prev = flatLessons[idx - 1];

  return (
    <AppShell>
      <Link
        href={`/courses/${course.slug}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900 dark:hover:text-ink-100"
      >
        <ChevronLeft className="h-4 w-4" /> Back to course
      </Link>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Badge tone="brand">{course.title}</Badge>
            {lesson.preventSkip && <Badge tone="danger">No-skip</Badge>}
          </div>
          <h1 className="mb-4 text-2xl font-semibold text-ink-900 dark:text-ink-50">
            {lesson.title}
          </h1>

          {lesson.type === "VIDEO" || lesson.type === "EMBED" ? (
            <VideoPlayer preventSkip={lesson.preventSkip} />
          ) : lesson.type === "QUIZ" ? (
            <Card>
              <CardBody className="text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-brand-500" />
                <h2 className="mt-3 text-lg font-semibold">Knowledge check</h2>
                <p className="mt-1 text-sm text-ink-500">
                  This lesson is an assessment. Complete it to mark progress.
                </p>
                <Link href={`/quiz/${lesson.id}`}>
                  <Button className="mt-4">Start quiz</Button>
                </Link>
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardBody className="space-y-3">
                <FileText className="h-8 w-8 text-brand-500" />
                <h2 className="text-lg font-semibold">Read & acknowledge</h2>
                <p className="text-sm text-ink-500">
                  Review the document below. Time-on-page is tracked for compliance.
                </p>
                <div className="rounded-xl border border-ink-100 bg-ink-50 p-6 text-sm text-ink-700 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200">
                  <p className="font-semibold">Acceptable Use Policy</p>
                  <p className="mt-2">
                    Acme employees agree to use company resources responsibly,
                    protect confidential data, and report suspected security
                    incidents to the Information Security team.
                  </p>
                  <p className="mt-2">
                    Violations may result in disciplinary action up to and including
                    termination of employment.
                  </p>
                </div>
                <Button variant="outline">I&apos;ve read this document</Button>
              </CardBody>
            </Card>
          )}

          <div className="mt-5 flex items-center justify-between">
            {prev ? (
              <Link href={`/learn/${course.slug}/${prev.id}`}>
                <Button variant="outline">
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/learn/${course.slug}/${next.id}`}>
                <Button>Mark complete & continue</Button>
              </Link>
            ) : (
              <Link href={`/courses/${course.slug}`}>
                <Button>Finish course</Button>
              </Link>
            )}
          </div>
        </div>

        <aside>
          <Card>
            <CardBody className="space-y-1">
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
                Course outline
              </p>
              {course.modules.map((m, mi) => (
                <div key={m.id} className="pt-2">
                  <p className="px-2 text-xs font-semibold text-ink-700 dark:text-ink-200">
                    Module {mi + 1}: {m.title}
                  </p>
                  <ul className="mt-1 space-y-0.5">
                    {m.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      return (
                        <li key={l.id}>
                          <Link
                            href={`/learn/${course.slug}/${l.id}`}
                            className={`flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition ${
                              active
                                ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                                : "text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
                            }`}
                          >
                            <PlayCircle className="h-4 w-4 shrink-0" />
                            <span className="flex-1">{l.title}</span>
                            <span className="text-[10px] text-ink-400">
                              {Math.round(l.durationSeconds / 60)}m
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </CardBody>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}

export function generateStaticParams() {
  return courses.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.map((l) => ({ slug: c.slug, lessonId: l.id }))),
  );
}
