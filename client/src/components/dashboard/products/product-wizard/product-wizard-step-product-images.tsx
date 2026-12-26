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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-green-100">
            <Images className="h-4 w-4 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              Product Images
            </h3>
            <p className="text-sm text-slate-600">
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
