"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Company } from "@/types";
import { Edit, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteCompany } from "@/lib/company-actions";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  const router = useRouter();

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();

    const confirmed = window.confirm(
      "Are you sure you want to delete this company?",
    );
    if (!confirmed) return;

    try {
      await deleteCompany({ id: company.id.toString() });
      toast.success("Company deleted successfully");
      router.refresh();
    } catch (error) {
      console.error("Error deleting company:", error);
      toast.error("Failed to delete company");
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow rounded-md border gap-0 flex flex-col p-0">
      <CardHeader className="p-0">
        <div className="flex items-center justify-center aspect-square relative p-2">
          {company.logoUrl && (
            <Image
              src={company.logoUrl as string}
              alt={company.name}
              width={200}
              height={200}
              className="object-contain w-auto h-auto"
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col grow py-4">
        <div className="flex items-center gap-2 mb-3">
          <CardTitle className="text-xl font-semibold text-gray-900">
            {company.name}
          </CardTitle>
        </div>

        <div className="flex gap-2 mt-auto">
          <Link href={`/dashboard/companies/${company.id}/edit`}>
            <Button variant="secondary" size="lg" className="flex-1">
              <Edit className="h-5 w-5 mr-1" />
              Edit
            </Button>
          </Link>
          <Button variant="destructive" size="lg" onClick={handleDelete}>
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
