import Link from "next/link";
import { Clock, Star, Users } from "lucide-react";
import type { Course } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { formatDuration } from "@/lib/utils";

export function CourseCard({
  course,
  progress,
  href,
}: {
  course: Course;
  progress?: number;
  href?: string;
}) {
  return (
    <Link
      href={href ?? `/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-glow dark:border-ink-800 dark:bg-ink-900"
    >
      <div className="relative aspect-video overflow-hidden bg-ink-100 dark:bg-ink-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {course.isMandatory && <Badge tone="brand">Mandatory</Badge>}
          {course.isCompliance && <Badge tone="warning">Compliance</Badge>}
        </div>
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
          <Clock className="h-3 w-3" />
          {formatDuration(course.durationMinutes)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {course.category}
        </p>
        <h3 className="mt-1.5 text-base font-semibold leading-snug text-ink-900 line-clamp-2 dark:text-ink-50">
          {course.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-500 dark:text-ink-400">
          {course.summary}
        </p>

        <div className="mt-3 flex items-center gap-3 text-xs text-ink-500">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-amber-500" />
            {course.rating.toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {course.enrolled} enrolled
          </span>
        </div>

        {typeof progress === "number" && (
          <div className="mt-3">
            <Progress value={progress} />
            <p className="mt-1 text-xs text-ink-500">{progress}% complete</p>
          </div>
        )}
      </div>
    </Link>
  );
}
