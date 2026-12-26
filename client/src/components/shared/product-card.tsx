"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Product } from "@/types";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="overflow-hidden h-96 mx-1 gap-0 mb-5 p-0">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.moreViews[0]?.imageUrl}
            alt={`${product.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="py-4 flex flex-col gap-1">
          <h3 className="font-semibold text-2xl line-clamp-1">{product.name}</h3>
          <p className="text-xl text-gray-700 line-clamp-1">
            {product.quickOverview}
          </p>
          <p className="text-lg text-muted-foreground line-clamp-1">
            {product.description}
          </p>

          <div className="flex items-center gap-2 mt-2">
            <Link
              href={`/products/${product.id}`}
              className="text-md bg-primary text-white px-4 py-2 rounded-md w-fit"
            >
              View Details
            </Link>

            {product.isBestSeller && (
              <span className="px-4 py-2 inline-flex items-center gap-2 rounded-md text-sm font-medium bg-amber-100 text-amber-900 border border-amber-200">
                <Star className="h-4 w-4" />
                Best Seller
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
