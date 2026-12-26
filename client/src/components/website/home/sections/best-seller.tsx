import { Reveal } from "@/components/motion/reveal";
import { Rail } from "@/components/shared/rail";
import SectionHeader from "@/components/shared/section-header";
import { ProductPage } from "@/types";
import { Suspense } from "react";
import { ProductsShowcase } from "../products-showcase";
import ProductsCarouselSkeleton from "../skeletons/products-carousel-skeleton";

interface BestSellerProps {
  productsPromise: Promise<ProductPage>;
}

export default async function BestSeller({ productsPromise }: BestSellerProps) {
  return (
    <Reveal className="py-12 md:py-20">
      <Rail>
        <SectionHeader title="Medical System's Best Seller Products" />

        <Suspense fallback={<ProductsCarouselSkeleton />}>
          <ProductsShowcase productsPromise={productsPromise} />
        </Suspense>
      </Rail>
    </Reveal>
  );
}
