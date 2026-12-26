"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/types";
import { Package, Save, ZoomIn } from "lucide-react";
import Image from "next/image";
import { ImageModal } from "@/components/ui/image-modal";

interface ProductInfoCardProps {
  product: Product;
}

export function ProductInfoCard({ product }: ProductInfoCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <Card className="h-full gap-0 p-0">
      <CardHeader className="rounded-none border-b bg-muted p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-white text-primary">
            <Save className="size-5" />
          </div>
          <CardTitle className="text-lg">
            Product Information
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Company
            </label>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
                <Package className="size-4 text-primary" />
              </div>
              <p className="text-lg font-semibold">
                {product.companyName}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">
            Quick Overview
          </label>
          <div className="rounded-lg border bg-muted p-4">
            <p className="text-foreground leading-relaxed">
              {product.quickOverview}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">
            Description
          </label>
          <div className="rounded-lg border bg-muted p-4">
            <p className="text-foreground leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {product.features && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Features
            </label>
            <div className="rounded-lg border bg-muted p-4">
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {product.features}
              </p>
            </div>
          </div>
        )}

        {product.equipmentComponents && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Equipment Components
            </label>
            <div className="rounded-lg border bg-muted p-4">
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {product.equipmentComponents}
              </p>
            </div>
          </div>
        )}

        {product.options && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Options
            </label>
            <div className="rounded-lg border bg-muted p-4">
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {product.options}
              </p>
            </div>
          </div>
        )}

        {product.applications && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Applications
            </label>
            <div className="rounded-lg border bg-muted p-4">
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {product.applications}
              </p>
            </div>
          </div>
        )}

        {product.specificationImageUrl && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              Specification
            </label>
            <div
              className="group relative aspect-video w-full cursor-pointer rounded-lg border bg-muted p-4 transition-colors hover:border-primary"
              onClick={() => setIsModalOpen(true)}
            >
              <Image
                src={product.specificationImageUrl}
                alt={`${product.name} specification`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-contain"
              />
              <div className="absolute px-6 md:px-4 inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        )}

        {product.productFiles && product.productFiles.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground">
              PDF Files
            </label>
            <div className="rounded-lg border bg-muted p-4">
              <ul className="space-y-2">
                {product.productFiles.map((f) => {
                  return (
                    <li
                      key={f.id}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-foreground line-clamp-1">
                        {f.name}
                      </span>
                      {f.fileUrl ? (
                        <a
                          href={f.fileUrl}
                          target="_blank"
                          download={f.name}
                          className="text-sm text-primary underline"
                        >
                          Preview
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          (unavailable)
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </CardContent>

      {/* Image Modal */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        imageUrl={product.specificationImageUrl!}
        alt={`${product.name} specification`}
      />
    </Card>
  );
}
