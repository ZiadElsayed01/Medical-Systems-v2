"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProductBrochureRow } from "@/types";

interface ProductWizardStepBrochuresProps {
  pdfFiles: File[];
  onPdfFilesChange: (files: File[]) => void;
  onAddPdfFiles: (files: File[]) => void;
  existingPdfFiles: ProductBrochureRow[];
  productIdForEdit?: string;
  onExistingRemoved: (file: ProductBrochureRow) => void | Promise<void>;
}

export function ProductWizardStepBrochures({
  pdfFiles,
  onPdfFilesChange,
  onAddPdfFiles,
  existingPdfFiles,
  productIdForEdit,
  onExistingRemoved,
}: ProductWizardStepBrochuresProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-800">Brochures (PDF)</h3>
        <p className="text-sm text-slate-600">
          Upload one or more brochures as PDF files (50MB each max)
        </p>
      </div>

      <Input
        type="file"
        accept="application/pdf"
        multiple
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          onAddPdfFiles(files);
        }}
      />

      {pdfFiles.length > 0 && (
        <div className="border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-medium text-slate-700">
              Selected brochures ({pdfFiles.length})
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => onPdfFilesChange([])}
            >
              Clear
            </Button>
          </div>
          <ul className="mt-2 space-y-1">
            {pdfFiles.map((f) => (
              <li
                key={`${f.name}-${f.size}-${f.lastModified}`}
                className="flex items-center justify-between gap-3 text-sm text-slate-600"
              >
                <span className="line-clamp-1">{f.name}</span>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() =>
                    onPdfFilesChange(
                      pdfFiles.filter(
                        (x) =>
                          !(
                            x.name === f.name &&
                            x.size === f.size &&
                            x.lastModified === f.lastModified
                          ),
                      ),
                    )
                  }
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {existingPdfFiles.length > 0 && productIdForEdit && (
        <div className="border border-slate-200 bg-white p-3">
          <div className="text-sm font-medium text-slate-700">
            Existing brochures ({existingPdfFiles.length})
          </div>
          <ul className="mt-2 space-y-1">
            {existingPdfFiles.map((f) => (
              <li
                key={f.id}
                className="flex items-center justify-between gap-3 text-sm text-slate-600"
              >
                <span className="line-clamp-1">{f.name}</span>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => void onExistingRemoved(f)}
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
