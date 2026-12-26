"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BasicInformationSection } from "@/components/dashboard/products";
import { ProductWizardProgress } from "@/components/dashboard/products/product-wizard/product-wizard-progress";
import { ProductWizardStepBrochures } from "@/components/dashboard/products/product-wizard/product-wizard-step-brochures";
import { ProductWizardStepProductImages } from "@/components/dashboard/products/product-wizard/product-wizard-step-product-images";
import { ProductWizardStepSpecification } from "@/components/dashboard/products/product-wizard/product-wizard-step-specification";
import { FormHeader } from "@/components/shared/product-form-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { ChevronLeft, ChevronRight, Loader2, Save } from "lucide-react";

import { useProductMedia } from "@/hooks/use-product-media";
import { useProductWizard } from "@/hooks/use-product-wizard";
import { deleteProductFile } from "@/lib/product-actions";
import { productSchema, ProductFormInput } from "@/lib/validation";
import { Company, Product } from "@/types";

interface ProductFormProps {
  mode: "add" | "edit";
  productId?: string;
  companiesPromise: Promise<Company[]>;
  productPromise?: Promise<Product>;
}

export function ProductForm({
  mode,
  productId,
  companiesPromise,
  productPromise,
}: ProductFormProps) {
  const router = useRouter();
  const companies = use(companiesPromise);

  const initialProduct: Product | undefined = productPromise
    ? use(productPromise)
    : undefined;

  const {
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
    validateSpecificationStep,
    validateImagesStep,
    validateBrochuresStep,
  } = useProductMedia(initialProduct);

  const form = useForm<ProductFormInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialProduct?.name ?? "",
      quickOverview: initialProduct?.quickOverview ?? "",
      description: initialProduct?.description ?? "",
      features: initialProduct?.features ?? "",
      equipmentComponents: initialProduct?.equipmentComponents ?? "",
      options: initialProduct?.options ?? "",
      applications: initialProduct?.applications ?? "",
      isBestSeller: initialProduct?.isBestSeller ?? false,
      companyId: initialProduct?.companyId ?? "",
    },
  });

  const wizard = useProductWizard({
    mode,
    productId,
    form,
    media: {
      specificationImage,
      pdfFiles,
      productImages,
      validateSpecificationStep,
      validateImagesStep,
      validateBrochuresStep,
    },
    router,
  });

  function mergePdfFiles(incoming: File[]) {
    setPdfFiles((prev) => {
      const merged = [...prev, ...incoming];
      const unique: File[] = [];
      const seen = new Set<string>();
      for (const f of merged) {
        const key = `${f.name}-${f.size}-${f.lastModified}`;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(f);
        }
      }
      return unique;
    });
  }

  async function handleRemoveExistingFile(f: { id: string }) {
    if (!productId) return;
    await deleteProductFile(f.id);
    setExistingPdfFiles((prev) => prev.filter((x) => x.id !== f.id));
  }

  const primaryActionLabel = wizard.isLastStep
    ? mode === "edit"
      ? "Save product"
      : "Complete setup"
    : "Next";

  return (
    <div>
      <div className="space-y-6">
        <FormHeader
          formType="Products"
          linkRoute="/dashboard/products"
          title={mode === "add" ? "Add New Product" : "Edit Product"}
          description={
            mode === "add"
              ? "Create a new product for your inventory"
              : "Update product information"
          }
        />

        <Card className="gap-0 p-0">
          <CardHeader className="rounded-none border-b bg-muted p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                <Save className="size-5" />
              </div>
              <div>
                <CardTitle className="text-lg">
                  Product wizard
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Work through each step: basics, specification image, gallery,
                  then brochures.
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 md:p-8">
            <ProductWizardProgress
              steps={wizard.steps}
              stepIndex={wizard.stepIndex}
              className="mb-8"
            />

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <FieldGroup className="mb-0">
                {wizard.currentStep === "basic" && (
                  <BasicInformationSection form={form} companies={companies} />
                )}

                {wizard.currentStep === "specification" && (
                  <ProductWizardStepSpecification
                    specificationImage={specificationImage}
                    onSpecificationImageChange={setSpecificationImage}
                    specPreviewUrl={specPreviewUrl}
                    existingSpecSrc={existingSpecSrc}
                  />
                )}

                {wizard.currentStep === "images" && (
                  <ProductWizardStepProductImages
                    productId={wizard.effectiveProductId}
                    productImages={productImages}
                    onImagesChange={setProductImages}
                  />
                )}

                {wizard.currentStep === "brochures" && (
                  <ProductWizardStepBrochures
                    pdfFiles={pdfFiles}
                    onPdfFilesChange={setPdfFiles}
                    onAddPdfFiles={mergePdfFiles}
                    existingPdfFiles={existingPdfFiles}
                    productIdForEdit={mode === "edit" ? productId : undefined}
                    onExistingRemoved={handleRemoveExistingFile}
                  />
                )}
              </FieldGroup>

              <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
                {wizard.stepIndex > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={wizard.busy}
                    onClick={() => wizard.goBack()}
                    className="gap-1"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </Button>
                )}

                <Button
                  type="button"
                  size="lg"
                  className="min-w-35 flex-1"
                  disabled={wizard.busy}
                  onClick={() => void wizard.goNext()}
                >
                  {wizard.busy ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Please wait…
                    </>
                  ) : (
                    <>
                      {primaryActionLabel}
                      {!wizard.isLastStep && (
                        <ChevronRight className="ml-1 h-4 w-4" />
                      )}
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="destructive"
                  size="lg"
                  className="min-w-30"
                  disabled={wizard.busy}
                  onClick={() => void wizard.cancel()}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
