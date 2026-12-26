import { ProductPage } from "@/types";
import { ProductsCarousel } from "./products-carousel";

interface ProductsShowcaseProps {
  productsPromise: Promise<ProductPage>;
}

export async function ProductsShowcase({
  productsPromise,
}: ProductsShowcaseProps) {
  const products = await productsPromise;

  const bestSellerProducts = products.data.filter(
    (product) => product.isBestSeller,
  );
  return <ProductsCarousel products={bestSellerProducts} />;
}
