import { Award, Bell, Clock, Megaphone, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody } from "@/components/ui/Card";

const NOTIFICATIONS = [
  {
    id: "n1",
    icon: ShieldAlert,
    tone: "text-red-600 bg-red-50",
    title: "Cybersecurity Awareness 2025 — due in 5 days",
    body: "Complete the mandatory annual training to stay compliant.",
    when: "2h ago",
  },
  {
    id: "n2",
    icon: Award,
    tone: "text-emerald-600 bg-emerald-50",
    title: "Certificate issued: IT Onboarding Path",
    body: "Your downloadable PDF certificate is now available.",
    when: "yesterday",
  },
  {
    id: "n3",
    icon: Megaphone,
    tone: "text-brand-600 bg-brand-50",
    title: "New course published: Manager Development Track",
    body: "Apply now — the next cohort starts in two weeks.",
    when: "2 days ago",
  },
  {
    id: "n4",
    icon: Clock,
    tone: "text-amber-600 bg-amber-50",
    title: "Your certificate for Data Privacy expires in 105 days",
    body: "Refresh training before expiration to remain compliant.",
    when: "1 week ago",
  },
];

export default function NotificationsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Notifications"
        subtitle="Email, in-app and Microsoft Teams notifications, all in one place."
      />

      <Card>
        <CardBody className="divide-y divide-ink-100 p-0 dark:divide-ink-800">
          {NOTIFICATIONS.map((n) => {
            const Icon = n.icon;
            return (
              <div key={n.id} className="flex gap-4 p-4">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${n.tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{n.title}</p>
                  <p className="text-sm text-ink-500">{n.body}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-ink-400">{n.when}</span>
                  <Bell className="h-4 w-4 text-ink-300" />
                </div>
              </div>
            );
          })}
        </CardBody>
      </Card>
    </AppShell>
  );
}
