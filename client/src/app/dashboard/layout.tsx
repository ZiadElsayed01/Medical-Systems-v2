import SideBar from "@/components/dashboard/layout/side-bar";
import { PageTransition } from "@/components/providers/page-transition";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "react-hot-toast";

export const dynamic = "force-dynamic";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SidebarProvider>
        <div className="flex h-screen w-full">
          <SideBar />
          <div className="flex flex-col flex-1">
            <div className="bg-linear-to-br from-blue-100 via-white to-purple-100 flex items-center justify-between p-2 border-b border-primary">
              <SidebarTrigger className="text-primary" />
            </div>
            <main className="flex-1 bg-linear-to-tr from-blue-100 via-white to-purple-100">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
        </div>
      </SidebarProvider>

      <Toaster />
    </>
  );
}
