import Link from "next/link";
import { BookOpen, Pencil, Plus, Search, Upload } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { courses } from "@/lib/mockData";
import { formatDuration } from "@/lib/utils";

export default function AdminCoursesPage() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Course catalog"
        subtitle="Build, schedule, and publish training across the organization."
        actions={
          <>
            <Button variant="outline">
              <Upload className="h-4 w-4" /> Import SCORM
            </Button>
            <Link href="/admin/courses/new">
              <Button>
                <Plus className="h-4 w-4" /> New course
              </Button>
            </Link>
          </>
        }
      />

      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-ink-100 p-4 dark:border-ink-800">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input placeholder="Search courses…" className="pl-9" />
          </div>
          <select className="h-10 rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
            <option>All categories</option>
            <option>Cybersecurity</option>
            <option>Compliance</option>
            <option>Onboarding</option>
            <option>Leadership</option>
          </select>
          <select className="h-10 rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
            <option>All statuses</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Archived</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500 dark:bg-ink-900/60">
              <tr>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Enrolled</th>
                <th className="px-4 py-3">Mandatory</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-ink-50/60 dark:hover:bg-ink-900/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.thumbnail} alt="" className="h-10 w-16 rounded-md object-cover" />
                      <div>
                        <p className="font-medium text-ink-900 dark:text-ink-50">{c.title}</p>
                        <p className="text-xs text-ink-500">{c.summary.slice(0, 70)}…</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-700 dark:text-ink-200">{c.category}</td>
                  <td className="px-4 py-3 text-ink-700 dark:text-ink-200">{formatDuration(c.durationMinutes)}</td>
                  <td className="px-4 py-3 text-ink-700 dark:text-ink-200">{c.enrolled}</td>
                  <td className="px-4 py-3">
                    {c.isMandatory ? <Badge tone="brand">Yes</Badge> : <Badge>No</Badge>}
                  </td>
                  <td className="px-4 py-3 text-ink-700 dark:text-ink-200">{c.author}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Button size="sm" variant="ghost"><Pencil className="h-4 w-4" /></Button>
                      <Link href={`/courses/${c.slug}`}>
                        <Button size="sm" variant="ghost"><BookOpen className="h-4 w-4" /></Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
