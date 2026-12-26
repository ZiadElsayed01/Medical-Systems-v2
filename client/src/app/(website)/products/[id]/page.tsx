import {
  ProductDetailHeader,
  ProductDetailLayout,
} from "@/components/dashboard/products";
import { ProductCard } from "@/components/shared/product-card";
import { Rail } from "@/components/shared/rail";
import SectionHeader from "@/components/shared/section-header";
import { getProduct, getRelatedProducts } from "@/lib/product-actions";

// Force dynamic rendering
export const dynamic = "force-dynamic";

interface WebsiteProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function WebsiteProductDetailPage({
  params,
}: WebsiteProductDetailPageProps) {
  const { id } = await params;
  const [product, relevant] = await Promise.all([
    getProduct(id),
    getRelatedProducts(id, 6),
  ]);

  return (
    <Rail className="space-y-6 py-8">
      <ProductDetailHeader
        product={product}
        showActions={false}
        backHref="/products"
        backLabel="Back to Products"
      />

      <ProductDetailLayout product={product} />

      {relevant.length > 0 && (
        <div className="pt-6 md:pt-14">
          <SectionHeader title="Relevant products" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relevant.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </Rail>
  );
}
