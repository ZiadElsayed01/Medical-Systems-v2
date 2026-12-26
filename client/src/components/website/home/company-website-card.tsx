import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { buildProductsHref } from "../products/products-routing";
import { Company } from "@/types";

export function CompanyWebsiteCard({ company }: { company: Company }) {
  return (
    <Card className="overflow-hidden h-96 hover:shadow-lg transition-shadow mx-1 gap-0 mb-5 duration-300 p-0">
      <div className="relative aspect-square overflow-hidden p-2 flex items-center justify-center">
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

      <CardContent className="py-4 flex flex-col gap-1">
        <h3 className="font-semibold text-2xl line-clamp-1">{company.name}</h3>

        <Link
          href={buildProductsHref({ company: company.name, page: 1 })}
          className="text-md bg-primary text-white px-4 py-2 rounded-md w-fit mt-2 hover:bg-primary/90 transition-colors"
          prefetch={true}
        >
          View Products
        </Link>
      </CardContent>
    </Card>
  );
}
