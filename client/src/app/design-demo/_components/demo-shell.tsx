"use client";

import { Button } from "@/components/ui/button";
import type {
  Company,
  Contact,
  DashboardStats,
  HeroPhoto,
  Product,
} from "@/types";
import { useState } from "react";
import { HomePreview } from "./home-preview";
import { Rail, tokens } from "./shared";
import { SystemPreview } from "./system-preview";

export function DemoShell({
  companies,
  products,
  hero,
  contact,
  stats,
}: {
  companies: Company[];
  products: Product[];
  hero: HeroPhoto[];
  contact?: Contact;
  stats: DashboardStats;
}) {
  const [view, setView] = useState<"home" | "system">("home");
  const [ruler, setRuler] = useState(false);

  return (
    <div
      className="min-h-screen bg-background text-foreground [&_h1]:font-(family-name:--font-head) [&_h2]:font-(family-name:--font-head) [&_h3]:font-(family-name:--font-head) [&_h4]:font-(family-name:--font-head)"
      style={tokens}
    >
      {view === "home" ? (
        <HomePreview
          companies={companies}
          products={products}
          hero={hero}
          contact={contact}
        />
      ) : (
        <SystemPreview stats={stats} />
      )}

      {ruler && (
        <div className="pointer-events-none fixed inset-0 z-50">
          <Rail className="h-full">
            <div className="h-full border-x-2 border-dashed border-rose-500" />
          </Rail>
        </div>
      )}

      <div
        dir="rtl"
        className="fixed bottom-4 left-1/2 z-60 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-wrap justify-center gap-2 rounded-xl border bg-white p-2 shadow-lg"
      >
        <Button
          className="h-9 px-3"
          variant={view === "home" ? "default" : "outline"}
          onClick={() => setView("home")}
        >
          الصفحة الرئيسية
        </Button>
        <Button
          className="h-9 px-3"
          variant={view === "system" ? "default" : "outline"}
          onClick={() => setView("system")}
        >
          الديزاين سيستم والسايد بار
        </Button>
        <Button
          className="h-9 px-3"
          variant={ruler ? "default" : "outline"}
          aria-pressed={ruler}
          onClick={() => setRuler((r) => !r)}
        >
          المسطرة
        </Button>
      </div>
    </div>
  );
}
