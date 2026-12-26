import { Reveal } from "@/components/motion/reveal";
import SectionHeader from "@/components/shared/section-header";
import { Product } from "@/types";
import { Suspense } from "react";
import { ProductsShowcase } from "../products-showcase";
import ProductsCarouselSkeleton from "../skeletons/products-carousel-skeleton";

interface BestSellerProps {
  productsPromise: Promise<{ content: Product[] }>;
}

export default async function BestSeller({ productsPromise }: BestSellerProps) {
  return (
    <Reveal className="py-24 bg-primary/5">
      <SectionHeader title="Medical System's Best Seller Products" />

      <Suspense fallback={<ProductsCarouselSkeleton />}>
        <ProductsShowcase productsPromise={productsPromise} />
      </Suspense>
    </Reveal>
  );
}
