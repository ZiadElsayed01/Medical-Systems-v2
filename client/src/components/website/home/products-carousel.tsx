"use client";
import { Product } from "@/types";
import { ProductCard } from "../../shared/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

interface ProductsCarouselProps {
  products: Product[];
}

const arrow =
  "static size-11 translate-y-0 border bg-white text-primary shadow-none";

export function ProductsCarousel({ products }: ProductsCarouselProps) {
  return (
    <Carousel
      // Steps one card at a time, so it rests on both edges of the rail.
      opts={{ loop: true, align: "start" }}
      plugins={[
        Autoplay({
          delay: 3500,
          stopOnMouseEnter: true,
          stopOnInteraction: false,
        }),
      ]}
      className="w-full"
    >
      <CarouselContent className="-ml-6">
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="pl-6 md:basis-1/2 lg:basis-1/4"
          >
            <ProductCard product={product} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex justify-center gap-3">
        <CarouselPrevious className={arrow} />
        <CarouselNext className={arrow} />
      </div>
    </Carousel>
  );
}
