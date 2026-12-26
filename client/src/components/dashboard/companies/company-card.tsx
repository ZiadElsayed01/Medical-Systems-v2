"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
    <Card className="gap-0 p-0 transition-colors hover:border-primary">
      <div className="relative aspect-16/10 bg-white">
        {company.logoUrl && (
          <Image
            src={company.logoUrl as string}
            alt={company.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 border-t p-4">
        <h3 className="line-clamp-1 text-xl font-semibold">{company.name}</h3>

        <div className="mt-auto flex gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/dashboard/companies/${company.id}/edit`}>
              <Edit />
              Edit
            </Link>
          </Button>
          <Button
            variant="destructive"
            size="icon"
            aria-label="Delete company"
            onClick={handleDelete}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </Card>
  );
}
