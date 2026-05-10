import { Filter, Plus, Search, Upload, UserCog } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const USERS = [
  { id: "u1", name: "Maya Chen", email: "maya.chen@acme.com", dept: "Engineering", role: "EMPLOYEE", status: "ACTIVE", progress: 84 },
  { id: "u2", name: "Diego Alvarez", email: "diego@acme.com", dept: "Sales", role: "MANAGER", status: "ACTIVE", progress: 67 },
  { id: "u3", name: "Priya Shah", email: "priya@acme.com", dept: "Marketing", role: "EMPLOYEE", status: "ACTIVE", progress: 91 },
  { id: "u4", name: "Sam O'Connor", email: "sam@acme.com", dept: "IT", role: "IT_ADMIN", status: "ACTIVE", progress: 100 },
  { id: "u5", name: "Lina Park", email: "lina@acme.com", dept: "Finance", role: "EMPLOYEE", status: "INACTIVE", progress: 12 },
  { id: "u6", name: "Hugo Müller", email: "hugo@acme.com", dept: "Operations", role: "TRAINER", status: "ACTIVE", progress: 76 },
  { id: "u7", name: "Aiko Tanaka", email: "aiko@acme.com", dept: "People & Culture", role: "HR_ADMIN", status: "ACTIVE", progress: 100 },
  { id: "u8", name: "Noah Williams", email: "noah@acme.com", dept: "Sales", role: "EMPLOYEE", status: "INVITED", progress: 0 },
];

const STATUS_TONES = {
  ACTIVE: "success",
  INACTIVE: "default",
  INVITED: "info",
  SUSPENDED: "danger",
} as const;

export default function UsersPage() {
  return (
    <AppShell variant="admin">
      <PageHeader
        title="Users"
        subtitle="Manage employees, roles, departments, and SSO provisioning."
        actions={
          <>
            <Button variant="outline">
              <Upload className="h-4 w-4" /> Bulk import
            </Button>
            <Button>
              <Plus className="h-4 w-4" /> Add user
            </Button>
          </>
        }
      />

      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-ink-100 p-4 dark:border-ink-800">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input placeholder="Search by name, email, department…" className="pl-9" />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" /> Department
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" /> Role
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" /> Status
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500 dark:bg-ink-900/60">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Compliance</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {USERS.map((u) => (
                <tr key={u.id} className="transition hover:bg-ink-50/60 dark:hover:bg-ink-900/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size={32} />
                      <div>
                        <p className="font-medium text-ink-900 dark:text-ink-50">{u.name}</p>
                        <p className="text-xs text-ink-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-700 dark:text-ink-200">{u.dept}</td>
                  <td className="px-4 py-3">
                    <Badge tone="brand">{u.role.replace("_", " ")}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={STATUS_TONES[u.status as keyof typeof STATUS_TONES] ?? "default"}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
                        <div
                          className="h-full bg-gradient-to-r from-brand-500 to-brand-600"
                          style={{ width: `${u.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-ink-500">{u.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button size="sm" variant="ghost">
                      <UserCog className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-ink-100 p-4 text-xs text-ink-500 dark:border-ink-800">
          <span>Showing 8 of 1,284 users</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Previous</Button>
            <Button size="sm" variant="outline">Next</Button>
          </div>
        </div>
      </Card>
    </AppShell>
  );
}
