import { getProduct } from "@/lib/product-actions";
import { ProductForm } from "@/components/dashboard/products";
import { getCompanies } from "@/lib/company-actions";

// Force dynamic rendering
export const dynamic = "force-dynamic";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const productPromise = getProduct(id);
  const companiesPromise = getCompanies();

  return (
    <ProductForm
      key={id}
      mode="edit"
      productPromise={productPromise}
      productId={id}
      companiesPromise={companiesPromise}
    />
  );
}
