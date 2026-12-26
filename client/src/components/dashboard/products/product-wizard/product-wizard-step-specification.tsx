"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

interface ProductWizardStepSpecificationProps {
  specificationImage: File | null;
  onSpecificationImageChange: (file: File | null) => void;
  specPreviewUrl: string | null;
  existingSpecSrc: string | null;
}

export function ProductWizardStepSpecification({
  specificationImage,
  onSpecificationImageChange,
  specPreviewUrl,
  existingSpecSrc,
}: ProductWizardStepSpecificationProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-800">
          Specification Image
        </h3>
        <p className="text-sm text-slate-600">
          Upload an image for specifications (PNG/JPG), max 2MB
        </p>
      </div>

      <Input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0] || null;
          onSpecificationImageChange(file);
        }}
      />

      {(specPreviewUrl || existingSpecSrc) && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="border border-slate-200 bg-white p-3">
            <div className="mb-2 text-sm font-medium text-slate-700">
              Preview
            </div>
            <div className="relative aspect-video w-full border border-slate-200 bg-slate-50">
              <Image
                src={(specPreviewUrl || existingSpecSrc || "") as string}
                alt="Specification preview"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="border border-slate-200 bg-white p-3">
            <div className="mb-2 text-sm font-medium text-slate-700">
              Status
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <div>
                {specificationImage
                  ? `Selected: ${specificationImage.name}`
                  : existingSpecSrc
                    ? "Current image exists (no new image selected)."
                    : "No image selected yet."}
              </div>
              {specificationImage && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onSpecificationImageChange(null)}
                >
                  Remove selected image
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
