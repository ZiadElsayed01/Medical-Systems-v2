import { HeroPhotoManager } from "@/components/dashboard/hero-photo-manager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardStats } from "@/lib/product-actions";
import { Building2, Package, Plus } from "lucide-react";
import Link from "next/link";

// Force dynamic rendering
export const dynamic = "force-dynamic";

const quickActions = [
  { href: "/dashboard/products", label: "View All Products", Icon: Package },
  { href: "/dashboard/products/add", label: "Add New Product", Icon: Plus },
  { href: "/dashboard/companies", label: "View All Companies", Icon: Building2 },
  { href: "/dashboard/companies/add", label: "Add New Company", Icon: Plus },
];

export default async function Dashboard() {
  const stats = await getDashboardStats();
  const cards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      note: "Active products",
      Icon: Package,
    },
    {
      title: "Total Companies",
      value: stats.totalCompanies,
      note: "Registered companies",
      Icon: Building2,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold md:text-4xl">Dashboard Overview</h1>
          <p className="mt-1 text-muted-foreground">
            Welcome to your medical management system
          </p>
        </div>
        <Badge variant="outline" className="h-9 bg-white px-4 text-sm">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {cards.map(({ title, value, note, Icon }) => (
          <Card key={title} className="gap-2 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{title}</h2>
              <div className="grid size-11 place-items-center rounded-lg bg-accent text-primary">
                <Icon className="size-5" strokeWidth={1.75} />
              </div>
            </div>
            <p className="font-heading text-4xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground">{note}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage your products and companies
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map(({ href, label, Icon }) => (
              <Button
                key={href}
                asChild
                variant="outline"
                className="h-12 w-full justify-start gap-3 text-[15px] hover:border-primary"
              >
                <Link href={href}>
                  <Icon className="size-5 text-primary" strokeWidth={1.75} />
                  {label}
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>

        <HeroPhotoManager />
      </div>
    </div>
  );
}
