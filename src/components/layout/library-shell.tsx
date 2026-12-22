import { MobileSidebar, Sidebar } from "@/components/layout/sidebar";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background w-full flex-1 items-start px-4 md:grid md:grid-cols-[256px_12px_minmax(0,1fr)] md:pr-8 md:pl-0 lg:grid-cols-[256px_12px_minmax(0,1fr)]">
      {/* Sidebar */}
      <MobileSidebar />
      <aside className="bg-sidebar text-sidebar-foreground fixed top-[65px] z-30 hidden h-[calc(100vh-65px)] w-full shrink-0 overflow-y-auto md:sticky md:block">
        <Sidebar />
      </aside>

      {/* Divider */}
      <div className="relative hidden h-[calc(100vh-65px)] w-full opacity-60 md:sticky md:top-[65px] md:block">
        <div className="sidebar-divider border-sidebar-border absolute inset-0 border-x" />
      </div>

      {/* Main content */}
      <main className="bg-background relative min-w-0 py-3 md:pl-5 lg:py-4 lg:pl-6">
        <div className="w-full min-w-0">{children}</div>
      </main>
    </div>
  );
}
