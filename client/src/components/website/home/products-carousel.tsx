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
import { motion, useReducedMotion } from "motion/react";
import Autoscroll from "embla-carousel-auto-scroll";

interface ProductsCarouselProps {
  products: Product[];
}

export function ProductsCarousel({ products }: ProductsCarouselProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Carousel
      opts={{
        loop: true,
      }}
      plugins={[Autoscroll(), Autoplay({ delay: 1000 })]}
      className="w-full"
    >
      <CarouselContent>
        {products.map((product, i) => (
          <CarouselItem
            key={product.id}
            className="basis-full md:basis-1/2 lg:basis-1/4"
          >
            {reduceMotion ? (
              <ProductCard product={product} />
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-24px" }}
                transition={{
                  duration: 0.05,
                  delay: (i % 4) * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex -left-12" />
      <CarouselNext className="hidden md:flex -right-12" />
    </Carousel>
  );
}
