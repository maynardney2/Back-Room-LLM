import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { AssistantChat } from "@/components/assistant/AssistantChat";

const SUGGESTIONS = [
  "What courses am I required to complete this quarter?",
  "Summarize the Acceptable Use Policy for me.",
  "Generate a 5-question phishing quiz from the last lesson.",
  "Which learning path fits a Service Desk Analyst?",
  "Explain the difference between GDPR and CCPA in one paragraph.",
];

export default function AssistantPage() {
  return (
    <AppShell>
      <PageHeader
        title="AI learning assistant"
        subtitle="Ask about your training, policies, or your learning path. Grounded in your company catalog."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <Card>
          <CardBody className="p-0">
            <AssistantChat suggestions={SUGGESTIONS} />
          </CardBody>
        </Card>

        <aside className="space-y-4">
          <Card>
            <CardBody>
              <div className="flex items-center gap-2 text-brand-600">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  What Lumen AI can do
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-600 dark:text-ink-300">
                <li>• Recommend courses from the catalog</li>
                <li>• Summarize lessons, policies and SOPs</li>
                <li>• Generate practice quizzes from a course</li>
                <li>• Explain complex compliance topics</li>
                <li>• Identify skills gaps against your role</li>
              </ul>
              <p className="mt-4 text-xs text-ink-500">
                Responses are grounded in your company&apos;s catalog. Personal
                data never leaves your tenant.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <p className="text-xs font-semibold uppercase text-ink-400">
                Model
              </p>
              <p className="mt-1 text-sm font-medium">
                {process.env.AI_MODEL ?? "claude-sonnet-4-6"}
              </p>
              <p className="mt-2 text-xs text-ink-500">
                Configurable in Settings → AI (admins only).
              </p>
            </CardBody>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
