import { productSchema, ProductFormInput } from "@/lib/validation";
import {
  createProduct,
  updateProduct,
  createProductImage,
  uploadProductSpecificationImage,
  deleteProduct,
} from "@/lib/product-actions";
import { uploadProductFileClient } from "@/lib/upload-product-file-client";
import { ProductGalleryImage, ProductImageEditable } from "@/types";
import type { UseFormReturn } from "react-hook-form";
import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

export const PRODUCT_WIZARD_STEPS = [
  "basic",
  "specification",
  "images",
  "brochures",
] as const;

export type ProductWizardStepId = (typeof PRODUCT_WIZARD_STEPS)[number];

interface UseProductMediaApi {
  specificationImage: File | null;
  pdfFiles: File[];
  productImages: ProductGalleryImage[];
  validateSpecificationStep: (canUpload: boolean) => boolean;
  validateImagesStep: () => boolean;
  validateBrochuresStep: (canUpload: boolean) => boolean;
}

interface UseProductWizardOptions {
  mode: "add" | "edit";
  productId?: string;
  form: UseFormReturn<ProductFormInput, unknown, ProductFormInput>;
  media: UseProductMediaApi;
  router: { push: (href: string) => void; refresh: () => void };
  onProductUpdated?: () => void;
}

export function useProductWizard({
  mode,
  productId,
  form,
  media,
  router,
  onProductUpdated,
}: UseProductWizardOptions) {
  const steps = useMemo(
    () => [...PRODUCT_WIZARD_STEPS] as ProductWizardStepId[],
    [],
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [createdProductId, setCreatedProductId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setCreatedProductId(null);
    setBusy(false);
  }, [mode, productId]);

  const currentStep = steps[stepIndex] ?? "basic";
  const isLastStep = stepIndex >= steps.length - 1;

  const effectiveProductId = useMemo(() => {
    if (mode === "edit" && productId) return productId;
    if (createdProductId) return createdProductId;
    return "";
  }, [mode, productId, createdProductId]);

  const uploadPendingProductImages = useCallback(
    async (pid: string) => {
      if (!pid) return;
      const uploadPromises = media.productImages
        .filter(
          (image): image is ProductImageEditable =>
            "imageBlob" in image && image.imageBlob instanceof File,
        )
        .map((image) =>
          createProductImage({
            productId: pid,
            imageBlob: image.imageBlob,
          }),
        );
      if (uploadPromises.length > 0) {
        await Promise.all(uploadPromises);
      }
    },
    [media.productImages],
  );

  const persistBasicStep = useCallback(async (): Promise<void> => {
    try {
      const data = productSchema.parse(form.getValues());
      if (mode === "add") {
        if (!createdProductId) {
          const created = await createProduct(data);
          setCreatedProductId(created.id);
          toast.success("Product draft saved — continue with media");
          return;
        }
        await updateProduct(createdProductId, data);
        return;
      }
      if (mode === "edit" && productId) {
        const updatedProduct = await updateProduct(productId, data);
        if (data.companyId && updatedProduct.companyId !== data.companyId) {
          form.reset({
            ...form.getValues(),
            companyId: updatedProduct.companyId,
          });
        }
      }
    } catch (err) {
      console.error("Error in persistBasicStep:", err);
      if (err instanceof Error) {
        throw err;
      }
      toast.error("Please check all required fields and try again");
      throw err;
    }
  }, [mode, createdProductId, productId, form]);

  const runSpecificationStep = useCallback(
    async (pid: string) => {
      if (!media.specificationImage) return;
      await uploadProductSpecificationImage(pid, media.specificationImage);
      toast.success("Specification image uploaded successfully");
    },
    [media.specificationImage],
  );

  const runBrochuresStep = useCallback(
    async (pid: string) => {
      if (media.pdfFiles.length === 0) return;
      const uploads = media.pdfFiles.map((file) =>
        uploadProductFileClient(pid, file),
      );
      await Promise.all(uploads);
      toast.success("Brochures uploaded successfully");
    },
    [media.pdfFiles],
  );

  const finishEdit = useCallback(async () => {
    if (!productId) throw new Error("Missing product");
    if (!media.validateImagesStep()) return;
    if (!media.validateBrochuresStep(true)) return;

    const data = productSchema.parse(form.getValues());
    await uploadPendingProductImages(productId);
    await runSpecificationStep(productId);
    await runBrochuresStep(productId);

    const updatedProduct = await updateProduct(productId, data);

    form.reset({
      name: updatedProduct.name,
      quickOverview: updatedProduct.quickOverview,
      description: updatedProduct.description,
      features: updatedProduct.features,
      equipmentComponents: updatedProduct.equipmentComponents || "",
      options: updatedProduct.options || "",
      applications: updatedProduct.applications || "",
      isBestSeller: updatedProduct.isBestSeller || false,
      companyId: updatedProduct.companyId,
    });

    toast.success("Product updated successfully");

    if (onProductUpdated) {
      onProductUpdated();
    }

    router.push("/dashboard/products");
  }, [
    form,
    productId,
    media,
    uploadPendingProductImages,
    runSpecificationStep,
    runBrochuresStep,
    router,
    onProductUpdated,
  ]);

  const completeAddAndRedirect = useCallback(async () => {
    toast.success("Product created successfully");
    router.push("/dashboard/products");
  }, [router]);

  const finishAddFromBrochures = useCallback(async () => {
    const pid = createdProductId;
    if (!pid) throw new Error("Missing created product");

    if (!media.validateBrochuresStep(true)) {
      toast.error("Please check brochure files and try again");
      return;
    }

    try {
      await runBrochuresStep(pid);
      await completeAddAndRedirect();
    } catch (error) {
      console.error("Error uploading brochures:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to upload brochures",
      );
      throw error;
    }
  }, [createdProductId, media, runBrochuresStep, completeAddAndRedirect]);

  const goNext = useCallback(async () => {
    if (busy) return;
    const step = steps[stepIndex];
    setBusy(true);
    try {
      if (step === "basic") {
        const valid = await form.trigger(undefined, { shouldFocus: true });
        if (!valid) return;
        await persistBasicStep();
        setStepIndex((i) => Math.min(i + 1, steps.length - 1));
        return;
      }

      if (step === "specification") {
        if (!media.validateSpecificationStep(true)) {
          toast.error("Please check specification image and try again");
          return;
        }
        const pid = effectiveProductId;
        if (!pid) {
          toast.error("Product is not ready yet");
          return;
        }
        try {
          await runSpecificationStep(pid);
        } catch (error) {
          console.error("Error uploading specification:", error);
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to upload specification image",
          );
          throw error;
        }
        setStepIndex((i) => Math.min(i + 1, steps.length - 1));
        return;
      }

      if (step === "images") {
        if (!media.validateImagesStep()) {
          toast.error("Please check image files and try again");
          return;
        }
        if (mode === "add") {
          const pid = effectiveProductId;
          if (!pid) {
            toast.error("Product is not ready yet");
            return;
          }
          try {
            await uploadPendingProductImages(pid);
            toast.success("Product images uploaded successfully");
          } catch (error) {
            console.error("Error uploading images:", error);
            toast.error(
              error instanceof Error
                ? error.message
                : "Failed to upload images",
            );
            throw error;
          }
        }
        if (isLastStep) {
          if (mode === "add") {
            await completeAddAndRedirect();
          } else {
            await finishEdit();
          }
          return;
        }
        setStepIndex((i) => Math.min(i + 1, steps.length - 1));
        return;
      }

      if (step === "brochures") {
        if (!media.validateBrochuresStep(true)) return;
        if (mode === "add") {
          await finishAddFromBrochures();
        } else {
          await finishEdit();
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setBusy(false);
    }
  }, [
    busy,
    steps,
    stepIndex,
    form,
    persistBasicStep,
    media,
    effectiveProductId,
    runSpecificationStep,
    uploadPendingProductImages,
    isLastStep,
    mode,
    completeAddAndRedirect,
    finishAddFromBrochures,
    finishEdit,
  ]);

  const goBack = useCallback(() => {
    setStepIndex((i) => Math.max(0, i - 1));
  }, []);

  const cancel = useCallback(async () => {
    if (mode !== "add" || !createdProductId) {
      router.push("/dashboard/products");
      return;
    }
    setBusy(true);
    try {
      await deleteProduct(createdProductId);
    } catch (err) {
      console.error(err);
      toast.error(
        err instanceof Error ? err.message : "Failed to remove draft product",
      );
    } finally {
      setBusy(false);
      router.push("/dashboard/products");
    }
  }, [mode, createdProductId, router]);

  return {
    steps,
    stepIndex,
    currentStep,
    isLastStep,
    busy,
    effectiveProductId,
    goNext,
    goBack,
    cancel,
  };
}
