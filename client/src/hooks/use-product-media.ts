import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  Product,
  ProductFile,
  ProductFilePreview,
  ProductGalleryImage,
  ProductImageEditable,
} from "@/types";
import { toImageSrc } from "@/lib/media";

const SPEC_MAX_BYTES = 20 * 1024 * 1024;
const PRODUCT_IMAGE_MAX_BYTES = 20 * 1024 * 1024;
const BROCHURE_MAX_BYTES = 50 * 1024 * 1024;

export function useProductMedia(initialProduct: Product | undefined) {
  // Images: allow mix of saved and new files
  const [productImages, setProductImages] = useState<ProductGalleryImage[]>(
    initialProduct?.moreViews ?? [],
  );

  // Specification image
  const [specificationImage, setSpecificationImage] = useState<File | null>(
    null,
  );

    // Type guard for editable images
  const isEditableImage = (
    img: ProductGalleryImage,
  ): img is ProductImageEditable => "imageBlob" in img;

  // Preview URLs - computed values instead of state
  const specPreviewUrl = useMemo(() => {
    if (!specificationImage) return null;
    return URL.createObjectURL(specificationImage);
  }, [specificationImage]);

  const imagePreviewUrls = useMemo(() => {
    const urls: Record<number, string> = {};
    productImages.filter(isEditableImage).forEach((img) => {
      urls[img.id] = URL.createObjectURL(img.imageBlob);
    });
    return urls;
  }, [productImages]);

  // PDF files
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);
  const [existingPdfFiles, setExistingPdfFiles] = useState<
    (ProductFile | ProductFilePreview)[]
  >(initialProduct?.productFiles ?? []);

  const existingSpecSrc = useMemo(
    () => toImageSrc(initialProduct?.specificationImageUrl) || null,
    [initialProduct?.specificationImageUrl],
  );



  // Cleanup effects for object URLs
  useEffect(() => {
    return () => {
      if (specPreviewUrl) {
        URL.revokeObjectURL(specPreviewUrl);
      }
    };
  }, [specPreviewUrl]);

  useEffect(() => {
    return () => {
      for (const url of Object.values(imagePreviewUrls)) {
        URL.revokeObjectURL(url);
      }
    };
  }, [imagePreviewUrls]);

  // Validators
  const validateSpecificationStep = (canUpload: boolean) => {
    if (!canUpload) return true;
    if (specificationImage && specificationImage.size > SPEC_MAX_BYTES) {
      toast.error("Specification image must be 20MB or less");
      return false;
    }
    return true;
  };

  const validateImagesStep = () => {
    const newProductImages = productImages
      .filter(isEditableImage)
      .map((img) => img.imageBlob);

    const oversized = newProductImages.find(
      (f) => f.size > PRODUCT_IMAGE_MAX_BYTES,
    );
    if (oversized) {
      toast.error("Each product image must be 20MB or less");
      return false;
    }
    return true;
  };

  const validateBrochuresStep = (canUpload: boolean) => {
    if (!canUpload) return true;
    const oversized = pdfFiles.find((f) => f.size > BROCHURE_MAX_BYTES);
    if (oversized) {
      toast.error("Each brochure (PDF) must be 50MB or less");
      return false;
    }
    return true;
  };

  return {
    productImages,
    setProductImages,
    specificationImage,
    setSpecificationImage,
    pdfFiles,
    setPdfFiles,
    existingPdfFiles,
    setExistingPdfFiles,
    existingSpecSrc,
    specPreviewUrl,
    imagePreviewUrls,
    validateSpecificationStep,
    validateImagesStep,
    validateBrochuresStep,
    isEditableImage,
  };
}
