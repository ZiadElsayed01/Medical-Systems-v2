import {
  ProductDetailHeader,
  ProductDetailLayout,
} from "@/components/dashboard/products";
import { ProductCard } from "@/components/shared/product-card";
import SectionHeader from "@/components/shared/section-header";
import {
  getProduct,
  getProductFiles,
  getAllProducts,
} from "@/lib/product-actions";

// Force dynamic rendering
export const dynamic = "force-dynamic";

interface WebsiteProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function WebsiteProductDetailPage({
  params,
}: WebsiteProductDetailPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  const [productFiles, allProducts] = await Promise.all([
    getProductFiles(product.id),
    getAllProducts(),
  ]);

  const relevant = allProducts.content
    .filter((p) => p.id !== product.id && p.companyName === product.companyName)
    .slice(0, 6);

  return (
    <div className="max-w-full mx-4">
      <ProductDetailHeader
        product={product}
        showActions={false}
        backHref="/products"
        backLabel="Back to Products"
      />

      <ProductDetailLayout product={{ ...product, productFiles }} />

      {relevant.length > 0 && (
        <div className="px-0 py-12">
          <SectionHeader title="Relevant products" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relevant.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
