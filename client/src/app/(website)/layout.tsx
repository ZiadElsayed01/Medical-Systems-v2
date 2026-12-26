import { PageTransition } from "@/components/providers/page-transition";
import Navbar from "@/components/website/layout/navbar";
import type { ReactNode } from "react";
import Footer from "@/components/website/layout/footer";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <main className="min-h-screen">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
