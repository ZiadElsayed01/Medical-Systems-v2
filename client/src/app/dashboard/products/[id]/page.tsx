import { getProduct, getProductFiles } from "@/lib/product-actions";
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
  const productFiles = await getProductFiles(product.id);

  return (
    <div>
      <ProductDetailHeader product={product} />
      <ProductDetailLayout product={{ ...product, productFiles }} />
    </div>
  );
}
