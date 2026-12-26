"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createProductImage, deleteProductImage } from "@/lib/product-actions";
import {
  ProductGalleryImage,
  ProductImageEditable
} from "@/types";
import { Image as ImageIcon, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";

interface ImageManagementDialogProps {
  productId: string;
  existingImages: ProductGalleryImage[];
  onImagesChange: (images: ProductGalleryImage[]) => void;
  children: React.ReactNode;
}

const isEditableImage = (
  img: ProductGalleryImage,
): img is ProductImageEditable => "imageBlob" in img;

export function ImageManagementDialog({
  productId,
  existingImages,
  onImagesChange,
  children,
}: ImageManagementDialogProps) {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<ProductGalleryImage[]>(existingImages);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});

  // Returns URL for previewing an image
  const getImagePreviewSrc = (img: ProductGalleryImage) => {
    if (isEditableImage(img)) {
      // Uploaded file
      const existing = previewUrls[img.id];
      if (existing) return existing;
      const url = URL.createObjectURL(img.imageBlob);
      setPreviewUrls((prev) => ({ ...prev, [img.id]: url }));
      return url;
    }
    // Existing ProductImage
    return img.imageUrl || "";
  };

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const maxBytes = 20 * 1024 * 1024;
    if (file.size > maxBytes) {
      toast.error("Product image must be 20MB or less");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setIsUploading(true);
    try {
      if (!productId) {
        // New product: add locally
        const tempImage: ProductImageEditable = {
          id: `temp-${Date.now()}`,
          productId: "",
          imageBlob: file,
        };
        const updatedImages = [...images, tempImage];
        setImages(updatedImages);
        onImagesChange(updatedImages);
        toast.success("Image added successfully");
      } else {
        // Existing product: upload to server
        const newImage = await createProductImage({
          productId,
          imageBlob: file,
        });
        const updatedImages = [...images, newImage];
        setImages(updatedImages);
        onImagesChange(updatedImages);
        toast.success("Image uploaded successfully");
      }
    } catch (error) {
      console.error("Error handling image:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to handle image",
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    try {
      const url = previewUrls[imageId];
      if (url) {
        URL.revokeObjectURL(url);
        setPreviewUrls((prev) => {
          const next = { ...prev };
          delete next[imageId];
          return next;
        });
      }

      const img = images.find((i) => i.id === imageId);
      if (!img) return;

      if (isEditableImage(img) && (!productId || img.id.startsWith("temp-"))) {
        // Remove local file
        const updatedImages = images.filter((i) => i.id !== imageId);
        setImages(updatedImages);
        onImagesChange(updatedImages);
        toast.success("Image removed successfully");
      } else {
        // Delete from server
        await deleteProductImage(imageId);
        const updatedImages = images.filter((i) => i.id !== imageId);
        setImages(updatedImages);
        onImagesChange(updatedImages);
        toast.success("Image deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="mx-auto max-h-[80vh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Manage Product Images</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Upload Section */}
          <div className="rounded-xl border-2 border-dashed border-input bg-muted p-6">
            <div className="text-center">
              <Upload className="mx-auto h-12 w-12 text-primary" />
              <div className="mt-4">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="mt-2 block text-sm font-medium text-foreground">
                    Upload new image
                  </span>
                  <Input
                    id="file-upload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    disabled={isUploading}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isUploading}
                    className="mt-2"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {isUploading ? "Uploading..." : "Choose File"}
                  </Button>
                </label>
                <p className="mt-2 text-xs text-muted-foreground">
                  PNG, JPG, up to 1MB
                </p>
              </div>
            </div>
          </div>

          {/* Images Grid */}
          {images.length > 0 ? (
            <div>
              <h3 className="text-lg font-medium mb-4">Current Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image) => (
                  <Card
                    key={image.id}
                    className="group relative p-0"
                  >
                    <CardContent className="p-0">
                      <div className="aspect-square relative overflow-hidden rounded-md">
                        <Image
                          src={getImagePreviewSrc(image)}
                          alt={`Product image ${image.id}`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          className="object-contain"
                        />
                        <div className="absolute inset-0 bg-black/50 bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteImage(image.id)}
                            className="h-10 w-10 p-0"
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <ImageIcon className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-2 text-sm font-medium text-foreground">
                No images
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Get started by uploading a product image.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
