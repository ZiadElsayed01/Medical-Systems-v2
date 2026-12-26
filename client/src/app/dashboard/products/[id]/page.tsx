import { getProduct } from "@/lib/product-actions";
import {
  ProductDetailHeader,
  ProductDetailLayout,
} from "@/components/dashboard/products";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="space-y-6">
      <ProductDetailHeader product={product} />
      <ProductDetailLayout product={product} />
    </div>
  );
}
