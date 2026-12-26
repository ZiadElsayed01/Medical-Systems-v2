import { ProductImageCard } from "./product-image-card";
import { ProductInfoCard } from "./product-info-card";
import { Product } from "@/types";

interface ProductDetailLayoutProps {
  product: Product;
}

export function ProductDetailLayout({ product }: ProductDetailLayoutProps) {
  return (
    <div className="min-h-screen px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-6">
        <div className="col-span-2">
          <ProductInfoCard product={product} />
        </div>
        <div className="col-span-2 lg:col-span-1">
          <ProductImageCard product={product} />
        </div>
      </div>
    </div>
  );
}
