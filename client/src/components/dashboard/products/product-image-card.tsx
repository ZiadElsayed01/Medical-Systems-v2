"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Product } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProductImageCardProps {
  product: Product;
}

export function ProductImageCard({ product }: ProductImageCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = product.moreViews || [];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) {
    return (
      <Card className="rounded-md gap-0 p-0 shadow-lg border-primary overflow-hidden bg-white">
        <CardContent className="p-4">
          <div className="relative aspect-square rounded-md overflow-hidden bg-slate-100 flex items-center justify-center">
            <p className="text-slate-500">No images available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-md gap-0 p-0 shadow-lg border-primary overflow-hidden bg-white">
      <CardContent className="p-4">
        <div className="space-y-4">
          {/* Main Image Display */}
          <div className="relative aspect-square rounded-md overflow-hidden bg-slate-100">
            <Image
              src={images[currentIndex].imageUrl}
              alt={`${product.name} - Image ${currentIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-contain hover:scale-105 transition-transform duration-300"
            />

            {/* Navigation Buttons */}
            {images.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={goToPrevious}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={goToNext}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}

            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
                {currentIndex + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Thumbnail Navigation */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-2">
              {images.map((image, index) => (
                <Button
                  key={image.id}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to image ${index + 1}`}
                  className={`bg-white shrink-0 relative w-24 h-24 rounded-md overflow-hidden border-2 transition-all ${
                    index === currentIndex
                      ? "border-blue-500 scale-110"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={image.imageUrl}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-contain"
                  />
                </Button>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
