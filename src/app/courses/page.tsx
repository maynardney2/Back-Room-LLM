import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { CourseCard } from "@/components/course/CourseCard";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { courses, enrollments } from "@/lib/mockData";
import { Search } from "lucide-react";

const CATEGORIES = ["All", "Cybersecurity", "Compliance", "Onboarding", "IT", "Leadership"];

export default function CourseLibrary() {
  return (
    <AppShell>
      <PageHeader
        title="Course Library"
        subtitle="Browse onboarding, compliance, technical and leadership training."
      />

      <div className="mb-6 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input placeholder="Search courses, tags, instructors…" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                i === 0
                  ? "bg-brand-500 text-white"
                  : "bg-ink-100 text-ink-700 hover:bg-ink-200 dark:bg-ink-800 dark:text-ink-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <section className="mb-10">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-lg font-semibold text-ink-900 dark:text-ink-50">Required for you</h2>
          <Badge tone="brand">{courses.filter((c) => c.isMandatory).length}</Badge>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses
            .filter((c) => c.isMandatory)
            .map((c) => {
              const e = enrollments.find((x) => x.courseId === c.id);
              return <CourseCard key={c.id} course={c} progress={e?.progress} />;
            })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-ink-900 dark:text-ink-50">All courses</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((c) => {
            const e = enrollments.find((x) => x.courseId === c.id);
            return <CourseCard key={c.id} course={c} progress={e?.progress} />;
          })}
        </div>
      </section>
    </AppShell>
  );
}
