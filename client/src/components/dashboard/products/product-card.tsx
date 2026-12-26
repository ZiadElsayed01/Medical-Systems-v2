"use client";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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

  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white";

  return (
    <Card className="h-full gap-0 p-0 transition-colors hover:border-primary">
      <div className="relative aspect-4/3 bg-white">
        {images.length > 0 ? (
          <>
            <Image
              src={images[currentIndex].imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-contain"
            />

            {images.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous image"
                  className={`${arrow} left-2`}
                  onClick={goToPrevious}
                >
                  <ChevronLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next image"
                  className={`${arrow} right-2`}
                  onClick={goToNext}
                >
                  <ChevronRight />
                </Button>

                {/* Image Counter */}
                <div className="absolute right-2 top-2 rounded-md bg-black/50 px-2 py-1 text-xs text-white">
                  {currentIndex + 1} / {images.length}
                </div>

                {/* Thumbnail Navigation */}
                <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-black/30 p-1">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => goToSlide(index, e)}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        index === currentIndex
                          ? "w-6 bg-white"
                          : "w-2 bg-white/50 hover:bg-white/75"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
            No Image
          </div>
        )}

        {product.isBestSeller && (
          <Badge
            variant="outline"
            className="absolute left-3 top-3 gap-1 border-amber-200 bg-amber-100 text-amber-900"
          >
            <Star className="size-3" />
            Best Seller
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t p-4">
        <h3 className="line-clamp-1 text-xl font-semibold">{product.name}</h3>
        <p className="line-clamp-2 min-h-11 text-[15px] leading-[22px] text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-2 flex gap-2">
          <Button className="flex-1" onClick={() => onView?.(product.id)}>
            <Eye />
            View
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onEdit?.(product.id)}
          >
            <Edit />
            Edit
          </Button>
          <Button
            variant="destructive"
            size="icon"
            aria-label="Delete product"
            onClick={() => onDelete?.(product.id)}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </Card>
  );
}
