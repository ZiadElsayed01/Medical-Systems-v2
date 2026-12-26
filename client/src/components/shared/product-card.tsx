import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Product } from "@/types";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = product.moreViews[0]?.imageUrl ?? product.specificationImageUrl;

  return (
    <Card className="h-full gap-0 p-0 transition-colors hover:border-primary">
      <div className="relative aspect-4/3 bg-white">
        {image && (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain"
          />
        )}
        {product.isBestSeller && (
          <Badge
            variant="outline"
            className="absolute left-3 top-3 gap-1 border-amber-200 bg-amber-100 text-amber-900"
          >
            <Star className="size-3" />
            Best Seller
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-xl font-semibold">{product.name}</h3>
        <p className="line-clamp-2 min-h-11 text-[15px] leading-[22px] text-muted-foreground">
          {product.quickOverview}
        </p>
        <Button asChild size="lg" className="mt-2 w-full">
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  );
}
