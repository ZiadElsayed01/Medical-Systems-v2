import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Company } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { buildProductsHref } from "../products/products-routing";

export function CompanyWebsiteCard({ company }: { company: Company }) {
  return (
    <Card className="h-full gap-0 p-0 transition-colors hover:border-primary">
      <div className="relative aspect-16/10">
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

      <div className="flex flex-col gap-3 p-4 text-center">
        <h3 className="line-clamp-1 text-xl font-semibold">{company.name}</h3>

        <Button asChild variant="outline" size="lg" className="w-full">
          <Link
            href={buildProductsHref({ company: company.name, page: 1 })}
            prefetch={true}
          >
            View Products
          </Link>
        </Button>
      </div>
    </Card>
  );
}
