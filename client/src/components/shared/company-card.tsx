import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { buildProductsHref } from "@/components/website/products/products-routing";
import { Company } from "@/types";

interface CompanyWebsiteCardProps {
  company: Company;
}

export default function CompanyWebsiteCard({
  company,
}: CompanyWebsiteCardProps) {
  return (
    <Card className="overflow-hidden h-96 hover:shadow-lg transition-shadow mx-1 gap-0 mb-5 duration-300 p-0">
      <div className="relative aspect-square overflow-hidden">
        {company.logoUrl && (
          <Image
            src={company.logoUrl as string}
            alt={company.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain hover:scale-105 transition-transform duration-300 w-auto h-auto"
          />
        )}
      </div>

      <CardContent className="py-4 flex flex-col gap-1">
        <h3 className="font-semibold text-2xl line-clamp-1">{company.name}</h3>

        <Link
          href={buildProductsHref({ company: company.name, page: 1 })}
          className="text-md bg-primary text-white px-4 py-2 rounded-none w-fit mt-2"
        >
          View Products
        </Link>
      </CardContent>
    </Card>
  );
}
