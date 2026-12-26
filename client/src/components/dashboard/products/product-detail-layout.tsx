import { ProductImageCard } from "./product-image-card";
import { ProductInfoCard } from "./product-info-card";
import { Product } from "@/types";

interface ProductDetailLayoutProps {
  product: Product;
}

export function ProductDetailLayout({ product }: ProductDetailLayoutProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <ProductInfoCard product={product} />
        </div>
        <div className="min-w-0">
          <ProductImageCard product={product} />
        </div>
      </div>
    </div>
  );
}
