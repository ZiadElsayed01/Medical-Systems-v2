import SideBar from "@/components/dashboard/layout/side-bar";
import { PageTransition } from "@/components/providers/page-transition";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { CSSProperties } from "react";
import { Toaster } from "react-hot-toast";

export const dynamic = "force-dynamic";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TooltipProvider>
        <SidebarProvider
          style={
            {
              "--sidebar-width": "15rem",
              "--sidebar-width-icon": "4.5rem",
            } as CSSProperties
          }
        >
          <SideBar />
          <div className="flex min-w-0 flex-1 flex-col bg-muted">
            <header className="sticky top-0 z-20 flex h-16 items-center border-b bg-white px-4 md:px-8">
              <SidebarTrigger className="-ml-2 text-primary" />
            </header>
            <main className="flex-1">
              {/* Same width and margins on every dashboard screen */}
              <div className="mx-auto w-full max-w-7xl p-4 md:p-8">
                <PageTransition>{children}</PageTransition>
              </div>
            </main>
          </div>
        </SidebarProvider>
      </TooltipProvider>

      <Toaster />
    </>
  );
}
