import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

export default function SettingsPage() {
  return (
    <AppShell variant="admin">
      <PageHeader title="Settings" subtitle="Branding, integrations and security." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Branding</CardTitle>
            <CardDescription>Customize the platform with your company identity.</CardDescription>
          </CardHeader>
          <CardBody className="space-y-4">
            <Field label="Workspace name">
              <Input defaultValue="Acme Corp" />
            </Field>
            <Field label="Primary color">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-lg bg-brand-500" />
                <Input defaultValue="#F97316" />
              </div>
            </Field>
            <Field label="Logo">
              <Button variant="outline">Upload PNG / SVG</Button>
            </Field>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Single Sign-On</CardTitle>
            <CardDescription>Microsoft Entra ID (Azure AD) — connected.</CardDescription>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-ink-100 p-3 dark:border-ink-800">
              <div>
                <p className="text-sm font-medium">Microsoft 365 / Entra ID</p>
                <p className="text-xs text-ink-500">Tenant: acme.onmicrosoft.com</p>
              </div>
              <Badge tone="success">Connected</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-ink-100 p-3 dark:border-ink-800">
              <div>
                <p className="text-sm font-medium">SAML 2.0</p>
                <p className="text-xs text-ink-500">Generic SAML provider</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-ink-100 p-3 dark:border-ink-800">
              <div>
                <p className="text-sm font-medium">Google Workspace</p>
                <p className="text-xs text-ink-500">OAuth 2.0</p>
              </div>
              <Button variant="outline" size="sm">Connect</Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Channels and reminder cadence.</CardDescription>
          </CardHeader>
          <CardBody className="space-y-4">
            <Toggle label="Email notifications" defaultOn />
            <Toggle label="In-platform notifications" defaultOn />
            <Toggle label="Microsoft Teams notifications" defaultOn />
            <Toggle label="Daily digest for managers" />
            <Field label="Deadline reminders">
              <select className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
                <option>14 / 7 / 1 days before</option>
                <option>7 / 1 days before</option>
                <option>1 day before only</option>
              </select>
            </Field>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Session and content protection.</CardDescription>
          </CardHeader>
          <CardBody className="space-y-4">
            <Field label="Session timeout (minutes)">
              <Input type="number" defaultValue={30} />
            </Field>
            <Toggle label="Require MFA for admins" defaultOn />
            <Toggle label="Restrict downloads of mandatory videos" defaultOn />
            <Toggle label="Watermark video stream with user email" defaultOn />
            <Toggle label="Block screen recording (where supported)" />
            <Field label="Password policy">
              <select className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-sm dark:border-ink-700 dark:bg-ink-900">
                <option>14+ chars · upper / lower / number / symbol</option>
                <option>12+ chars · upper / lower / number</option>
              </select>
            </Field>
          </CardBody>
        </Card>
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

function Toggle({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  return (
    <label className="flex items-center justify-between gap-4">
      <span className="text-sm">{label}</span>
      <span
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
          defaultOn ? "bg-brand-500" : "bg-ink-300 dark:bg-ink-700"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow transition ${
            defaultOn ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </span>
    </label>
  );
}
