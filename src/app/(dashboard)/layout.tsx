import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardNavbar } from "@/modules/dashboard/ui/components/dashboard-navbar";
import { DashboardSidebar } from "@/modules/dashboard/ui/components/dashboard-sidebar";

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <main className="relative flex min-h-svh min-w-0 flex-1 flex-col bg-gradient-to-br from-emerald-50 via-[#f3faf5] to-teal-50 dark:from-background dark:via-background dark:to-background">
        <div aria-hidden className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/3 size-72 rounded-full bg-teal-100/50 blur-3xl dark:bg-teal-500/5" />
        <DashboardNavbar />
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default Layout;
