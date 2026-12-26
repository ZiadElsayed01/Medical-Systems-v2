"use client";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Edit,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import Image from "next/image";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function ProductCard({
  product,
  onView,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const images = product.moreViews || [];

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const goToSlide = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  return (
    <motion.div
      className="h-full"
      whileHover={reduceMotion ? undefined : { scale: 1.015, y: -2 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="relative gap-0 hover:shadow-lg transition-shadow rounded-md border flex flex-col p-0 h-full">
        <CardHeader className="p-0">
          <div className="relative aspect-square flex items-center justify-center">
            {images.length > 0 ? (
              <>
                <Image
                  src={images[currentIndex].imageUrl}
                  alt={product.name}
                  className="object-contain h-full"
                  width={300}
                  height={300}
                />

                {images.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md"
                      onClick={goToPrevious}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md"
                      onClick={goToNext}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>

                    {/* Image Counter */}
                    <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                      {currentIndex + 1} / {images.length}
                    </div>

                    {/* Thumbnail Navigation */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 bg-black/30 p-1 rounded-full">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          onClick={(e) => goToSlide(index, e)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentIndex
                              ? "bg-white w-6"
                              : "bg-white/50 hover:bg-white/75"
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">No Image</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex flex-col grow p-4">
          <CardTitle className="text-2xl font-semibold">
            {product.name}
          </CardTitle>
          <CardDescription className="text-lg text-gray-600 mb-3 line-clamp-2 grow">
            {product.description}
          </CardDescription>

          {product.isBestSeller && (
            <span className="absolute z-50 top-2 left-2 inline-flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium bg-amber-100 text-amber-900 border border-amber-200">
              <Star className="h-4 w-4" />
              Best Seller
            </span>
          )}

          <div className="flex gap-2 mt-auto">
            <Button
              variant="default"
              size="lg"
              className="flex-1"
              onClick={() => onView?.(product.id)}
            >
              <Eye className="h-6 w-6 mr-1" />
              View
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => onEdit?.(product.id)}
            >
              <Edit className="h-6 w-6 mr-1" />
              Edit
            </Button>
            <Button
              variant="destructive"
              size="lg"
              onClick={() => onDelete?.(product.id)}
            >
              <Trash2 className="h-6 w-6" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
