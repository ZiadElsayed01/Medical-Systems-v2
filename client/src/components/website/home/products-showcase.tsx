import { Product } from "@/types";
import { ProductsCarousel } from "./products-carousel";

interface ProductsShowcaseProps {
  productsPromise: Promise<{ content: Product[] }>;
}

export async function ProductsShowcase({
  productsPromise,
}: ProductsShowcaseProps) {
  const products = await productsPromise;

  const bestSellerProducts = products.content.filter(
    (product) => product.isBestSeller,
  );
  return (
    <section>
      <div className="px-5 md:px-20">
        <ProductsCarousel products={bestSellerProducts} />
      </div>
    </section>
  );
}
