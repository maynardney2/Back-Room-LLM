import { Image as ImageIcon, Plus, UploadCloud } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function NewCoursePage() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Create a new course"
        subtitle="Upload videos, documents and build modular learning."
        actions={
          <>
            <Button variant="outline">Save draft</Button>
            <Button>Publish</Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Basics</CardTitle>
              <CardDescription>Title, summary and category.</CardDescription>
            </CardHeader>
            <CardBody className="space-y-4">
              <Field label="Title">
                <Input placeholder="e.g. Cybersecurity Awareness 2025" />
              </Field>
              <Field label="Short summary">
                <Input placeholder="One-line description shown on cards" />
              </Field>
              <Field label="Description">
                <textarea
                  rows={5}
                  placeholder="Long-form course description, objectives, audience…"
                  className="w-full rounded-xl border border-ink-200 bg-white p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-ink-700 dark:bg-ink-900"
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Category">
                  <select className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
                    <option>Cybersecurity</option>
                    <option>Compliance</option>
                    <option>Onboarding</option>
                    <option>Leadership</option>
                  </select>
                </Field>
                <Field label="Mandatory">
                  <select className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
                    <option>No</option>
                    <option>Yes</option>
                  </select>
                </Field>
                <Field label="Passing score (%)">
                  <Input type="number" defaultValue={80} />
                </Field>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Modules & lessons</CardTitle>
              <CardDescription>Drag to reorder. Each lesson can be a video, document, slides, embed, or quiz.</CardDescription>
            </CardHeader>
            <CardBody className="space-y-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-xl border border-dashed border-ink-200 p-4 dark:border-ink-700"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-100 text-sm font-bold text-brand-700">
                      {i}
                    </span>
                    <Input className="flex-1" placeholder={`Module ${i} title`} />
                  </div>
                  <div className="mt-3 space-y-2">
                    <LessonRow title="Welcome video" type="VIDEO" />
                    <LessonRow title="Knowledge check" type="QUIZ" />
                  </div>
                  <Button size="sm" variant="ghost" className="mt-2">
                    <Plus className="h-4 w-4" /> Add lesson
                  </Button>
                </div>
              ))}
              <Button variant="outline">
                <Plus className="h-4 w-4" /> Add module
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upload content</CardTitle>
              <CardDescription>Drag-and-drop video, PDF, PPTX, DOCX, SCORM, or paste an embed URL.</CardDescription>
            </CardHeader>
            <CardBody>
              <div className="grid place-items-center rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50 p-10 text-center dark:border-ink-700 dark:bg-ink-900/40">
                <UploadCloud className="h-8 w-8 text-ink-400" />
                <p className="mt-3 text-sm font-medium">Drop files here or click to browse</p>
                <p className="text-xs text-ink-500">Up to 5GB · MP4, PDF, PPTX, DOCX, SCORM 1.2/2004</p>
                <Button className="mt-3" size="sm">Browse files</Button>
              </div>
            </CardBody>
          </Card>
        </div>

        <aside className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Thumbnail</CardTitle>
              <CardDescription>1280×720 recommended.</CardDescription>
            </CardHeader>
            <CardBody>
              <div className="grid place-items-center rounded-xl border-2 border-dashed border-ink-200 p-8 dark:border-ink-700">
                <ImageIcon className="h-6 w-6 text-ink-400" />
                <p className="mt-2 text-xs text-ink-500">Click to upload</p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scheduling</CardTitle>
            </CardHeader>
            <CardBody className="space-y-3">
              <Field label="Available from">
                <Input type="date" />
              </Field>
              <Field label="Due date">
                <Input type="date" />
              </Field>
              <Field label="Cert. validity (days)">
                <Input type="number" defaultValue={365} />
              </Field>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audience</CardTitle>
              <CardDescription>Auto-assign to selected groups.</CardDescription>
            </CardHeader>
            <CardBody className="space-y-2 text-sm">
              {["All employees", "Engineering", "IT", "Sales", "New hires"].map((g) => (
                <label key={g} className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded text-brand-500 focus:ring-brand-500" />
                  {g}
                </label>
              ))}
            </CardBody>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-300">{label}</span>
      {children}
    </label>
  );
}

function LessonRow({ title, type }: { title: string; type: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-white px-3 py-2 text-sm shadow-sm dark:bg-ink-900">
      <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-100 text-[10px] font-bold text-brand-700">
        {type[0]}
      </span>
      <span className="flex-1">{title}</span>
      <span className="text-xs text-ink-400">{type}</span>
    </div>
  );
}
