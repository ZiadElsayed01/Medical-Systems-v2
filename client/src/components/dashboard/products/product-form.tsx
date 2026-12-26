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
      companyId: initialProduct?.companyId ?? 0,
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

  async function handleRemoveExistingFile(f: { id: number }) {
    if (!productId) return;
    await deleteProductFile(f.id.toString());
    setExistingPdfFiles((prev) => prev.filter((x) => x.id !== f.id));
  }

  const primaryActionLabel = wizard.isLastStep
    ? mode === "edit"
      ? "Save product"
      : "Complete setup"
    : "Next";

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 p-6">
      <div className="space-y-4">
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

        <Card className="overflow-hidden p-0 shadow-lg">
          <CardHeader className="rounded-none border-b bg-gray-100 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-100">
                <Save className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold text-slate-800">
                  Product wizard
                </CardTitle>
                <p className="text-sm text-slate-600">
                  Work through each step: basics, specification image, gallery,
                  then brochures.
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-8 py-6">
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

              <div className="flex flex-wrap gap-3 border-t mt-8 border-primary py-6">
                {wizard.stepIndex > 0 && (
                  <Button
                    type="button"
                    variant="outline"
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
                  className="min-w-[140px] flex-1"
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
                  className="min-w-[120px] flex-1"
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
