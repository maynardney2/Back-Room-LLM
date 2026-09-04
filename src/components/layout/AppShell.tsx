import { MobileNavProvider } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell({
  children,
  variant = "employee",
}: {
  children: React.ReactNode;
  variant?: "employee" | "admin";
}) {
  return (
    <MobileNavProvider>
      <div className="min-h-screen bg-ink-50 dark:bg-ink-950">
        <Sidebar variant={variant} />
        <div className="lg:pl-64">
          <Topbar variant={variant} />
          <main className="page-enter mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </MobileNavProvider>
  );
}
