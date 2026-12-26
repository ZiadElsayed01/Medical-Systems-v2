"use client";

import { ImageManagementDialog } from "@/components/dashboard/products/image-management-dialog";
import { Button } from "@/components/ui/button";
import { ProductGalleryImage } from "@/types";
import { Images } from "lucide-react";

interface ProductWizardStepProductImagesProps {
  productId: string;
  productImages: ProductGalleryImage[];
  onImagesChange: (images: ProductGalleryImage[]) => void;
}

export function ProductWizardStepProductImages({
  productId,
  productImages,
  onImagesChange,
}: ProductWizardStepProductImagesProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
            <Images className="size-4 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              Product Images
            </h3>
            <p className="text-sm text-muted-foreground">
              Manage product images ({productImages.length} images)
            </p>
          </div>
        </div>

        <ImageManagementDialog
          key={productId}
          productId={productId}
          existingImages={productImages}
          onImagesChange={onImagesChange}
        >
          <Button variant="outline" type="button">
            Manage Images
          </Button>
        </ImageManagementDialog>
      </div>
    </div>
  );
}
