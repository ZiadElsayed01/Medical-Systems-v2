import { HeroPhotoManager } from "@/components/dashboard/hero-photo-manager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCompanies } from "@/lib/company-actions";
import { getAllProducts } from "@/lib/product-actions";
import { Building, Package, Plus } from "lucide-react";
import Link from "next/link";

// Force dynamic rendering
export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const companies = await getCompanies();
  const products = await getAllProducts();

  return (
    <div className="min-h-screen p-6 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Welcome to your medical management system
          </p>
        </div>
        <Badge
          variant="secondary"
          className="rounded-md px-4 py-2 text-sm font-medium bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm"
        >
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="gap-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-semibold text-gray-800">
              Total Products
            </CardTitle>
            <div className="p-2 bg-blue-100 rounded-md">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-4xl font-bold bg-linear-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              {products.totalElements ? products.totalElements : 0}
            </p>
            <p className="text-sm text-gray-500 mt-1">Active products</p>
          </CardContent>
        </Card>

        <Card className="gap-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-semibold text-gray-800 ">
              Total Companies
            </CardTitle>
            <div className="p-2 bg-purple-100 rounded-md">
              <Building className="h-6 w-6 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-4xl font-bold bg-linear-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
              {companies.length ? companies.length : 0}
            </p>
            <p className="text-sm text-gray-500 mt-1">Registered companies</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border border-gray-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-semibold bg-linear-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
              <div className="p-2 bg-linear-to-r from-blue-100 to-purple-100 rounded-md">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              Quick Actions
            </CardTitle>
            <p className="text-gray-600 mt-2 text-sm md:text-[18px]">
              Manage your products and companies
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/products">
              <Button
                className="w-full justify-start mb-4 rounded-md py-6 text-base font-medium hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 bg-white border border-gray-200 shadow-sm"
                variant="outline"
              >
                <Package className="h-5 w-5 mr-3 text-blue-600" />
                View All Products
              </Button>
            </Link>

            <Link href="/dashboard/products/add">
              <Button
                className="w-full justify-start mb-4 rounded-md py-6 text-base font-medium hover:bg-green-50 hover:border-green-200 transition-all duration-200 bg-white border border-gray-200 shadow-sm"
                variant="outline"
              >
                <Plus className="h-5 w-5 mr-3 text-green-600" />
                Add New Product
              </Button>
            </Link>

            <Link href="/dashboard/companies">
              <Button
                className="w-full justify-start mb-4 rounded-md py-6 text-base font-medium hover:bg-purple-50 hover:border-purple-200 transition-all duration-200 bg-white border border-gray-200 shadow-sm"
                variant="outline"
              >
                <Building className="h-5 w-5 mr-3 text-purple-600" />
                View All Companies
              </Button>
            </Link>

            <Link href="/dashboard/companies/add">
              <Button
                className="w-full justify-start mb-4 rounded-md py-6 text-base font-medium hover:bg-green-50 hover:border-green-200 transition-all duration-200 bg-white border border-gray-200 shadow-sm"
                variant="outline"
              >
                <Plus className="h-5 w-5 mr-3 text-green-600" />
                Add New Company
              </Button>
            </Link>
          </CardContent>
        </Card>

        <HeroPhotoManager />
      </div>
    </div>
  );
}
