import { ProductForm } from "@/components/dashboard/products";
import { getCompanies } from "@/lib/company-actions";

// Force dynamic rendering
export const dynamic = "force-dynamic";

export default function AddProductPage() {
  const companiesPromise = getCompanies();
  return (
    <ProductForm key="add" mode="add" companiesPromise={companiesPromise} />
  );
}
