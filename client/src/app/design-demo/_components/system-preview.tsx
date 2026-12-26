"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import type { DashboardStats } from "@/types";
import {
  Building2,
  Info,
  LayoutDashboard,
  Package,
  PanelLeft,
  Phone,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { btn, Rail } from "./shared";

const nav = [
  { label: "Home", Icon: LayoutDashboard },
  { label: "Products", Icon: Package },
  { label: "Companies", Icon: Building2 },
  { label: "Contact", Icon: Phone },
  { label: "About", Icon: Info },
];

const colors = [
  { name: "Primary", token: "--primary", use: "Buttons, links, active item" },
  { name: "Logo blue", token: "--brand", use: "Curve and brand accents" },
  { name: "Deep", token: "--brand-deep", use: "Footer, dark bands" },
  { name: "Ink", token: "--foreground", use: "Text" },
  { name: "Surface", token: "--surface", use: "Section background" },
  { name: "Border", token: "--border", use: "Cards, dividers" },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-b py-10 lg:grid-cols-[14rem_1fr]">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function SidebarDemo({ stats }: { stats: DashboardStats }) {
  const [active, setActive] = useState("Home");
  const [collapsed, setCollapsed] = useState(false);
  const cards = [
    { label: "Total Products", value: stats.totalProducts, Icon: Package },
    { label: "Total Companies", value: stats.totalCompanies, Icon: Building2 },
  ];

  return (
    <SidebarProvider className="min-h-0 overflow-hidden rounded-xl border">
      <Sidebar
        collapsible="none"
        className={cn(
          "h-auto border-r bg-white bg-none transition-[width]",
          collapsed ? "w-18" : "w-60",
        )}
      >
        <SidebarHeader className="h-20 items-center justify-center border-b p-2">
          <Image
            src="/logo.png"
            alt="Medical Systems"
            width={183}
            height={99}
            className={cn("w-auto", collapsed ? "h-8" : "h-14")}
          />
        </SidebarHeader>
        <SidebarContent className="p-3">
          <SidebarMenu className="gap-1">
            {nav.map(({ label, Icon }) => (
              <SidebarMenuItem key={label}>
                <SidebarMenuButton
                  isActive={active === label}
                  onClick={() => setActive(label)}
                  aria-label={label}
                  title={collapsed ? label : undefined}
                  className={cn(
                    "h-11 cursor-pointer gap-3 rounded-lg px-3 text-[15px] font-medium hover:bg-accent hover:text-primary data-[active=true]:bg-primary data-[active=true]:text-white [&_svg]:size-5",
                    collapsed && "justify-center px-0",
                  )}
                >
                  <Icon strokeWidth={1.75} />
                  {!collapsed && <span>{label}</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col bg-muted">
        <div className="flex h-20 items-center gap-3 border-b bg-white px-4 md:px-6">
          <Button
            variant="ghost"
            className="size-11"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="size-5" />
          </Button>
          <h3 className="text-xl font-bold md:text-2xl">Dashboard Overview</h3>
        </div>
        <div className="grid gap-6 p-4 sm:grid-cols-2 md:p-6">
          {cards.map(({ label, value, Icon }) => (
            <Card
              key={label}
              className="flex-row items-center justify-between gap-4 rounded-xl border p-6 shadow-none ring-0"
            >
              <div>
                <p className="text-[15px] text-muted-foreground">{label}</p>
                <p className="text-4xl font-bold tabular-nums">{value}</p>
              </div>
              <div className="grid size-12 place-items-center rounded-lg bg-accent text-primary">
                <Icon className="size-6" strokeWidth={1.75} />
              </div>
            </Card>
          ))}
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Button className={btn}>
              <Plus /> Add New Product
            </Button>
            <Button variant="outline" className={btn}>
              <Plus /> Add New Company
            </Button>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

export function SystemPreview({ stats }: { stats: DashboardStats }) {
  return (
    <Rail className="pb-32 pt-10">
      <h1 className="border-b pb-6 text-4xl font-bold">Design system</h1>

      <Block title="Colors">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {colors.map((c) => (
            <li key={c.token}>
              <div
                className="h-20 rounded-xl border"
                style={{ background: `var(${c.token})` }}
              />
              <p className="mt-2 font-semibold">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.use}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type">
        <div className="space-y-3">
          <h2 className="text-5xl font-bold">Page title, 48</h2>
          <h2 className="text-4xl font-bold">Section title, 36</h2>
          <h3 className="text-xl font-semibold">Card title, 20</h3>
          <p className="text-base">
            Body text, 16. Roboto for reading, Roboto Condensed for headings.
          </p>
          <p className="text-sm text-muted-foreground">Supporting text, 14.</p>
        </div>
      </Block>

      <Block title="Spacing">
        <div className="flex flex-wrap items-end gap-6">
          {[8, 16, 24, 40, 64, 80].map((s) => (
            <div key={s} className="text-center text-sm">
              <div
                className="mx-auto bg-primary/25"
                style={{ width: s, height: s }}
              />
              <p className="mt-2 tabular-nums">{s}px</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-muted-foreground">
          Page width 1280px. Side margin 32px on desktop, 16px on mobile.
          Sections 80px apart (48px on mobile). Card gap 24px. Corners 10px for
          controls, 14px for cards.
        </p>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button className={btn}>Save changes</Button>
          <Button variant="outline" className={btn}>
            Cancel
          </Button>
          <Button variant="ghost" className={btn}>
            View all
          </Button>
          <Button variant="destructive" className={btn}>
            <Trash2 /> Delete product
          </Button>
          <Badge
            variant="outline"
            className="gap-1 border-amber-200 bg-amber-100 text-amber-900"
          >
            <Star className="size-3" /> Best Seller
          </Badge>
        </div>
      </Block>

      <Block title="Form fields">
        <div className="grid max-w-xl gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="d-name">Product name</Label>
            <Input
              id="d-name"
              className="h-11"
              placeholder="e.g. Ultrasound X200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="d-company">Company</Label>
            <Input id="d-company" className="h-11" />
          </div>
        </div>
      </Block>

      <section className="pt-10">
        <h2 className="mb-6 text-2xl font-bold">Dashboard sidebar</h2>
        <SidebarDemo stats={stats} />
      </section>
    </Rail>
  );
}
