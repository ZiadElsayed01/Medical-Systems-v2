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
    <Card className="rounded-md gap-0 p-0 shadow-lg border-primary overflow-hidden bg-white h-full">
      <CardHeader className="p-4 bg-gray-100 rounded-none">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-100">
            <Save className="h-5 w-5 text-blue-600" />
          </div>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Product Information
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Company
            </label>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                <Package className="h-4 w-4 text-blue-600" />
              </div>
              <p className="text-lg font-semibold text-slate-800">
                {product.companyName}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            Quick Overview
          </label>
          <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
            <p className="text-slate-700 leading-relaxed">
              {product.quickOverview}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            Description
          </label>
          <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
            <p className="text-slate-700 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {product.features && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Features
            </label>
            <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {product.features}
              </p>
            </div>
          </div>
        )}

        {product.equipmentComponents && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Equipment Components
            </label>
            <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {product.equipmentComponents}
              </p>
            </div>
          </div>
        )}

        {product.options && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Options
            </label>
            <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {product.options}
              </p>
            </div>
          </div>
        )}

        {product.applications && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Applications
            </label>
            <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {product.applications}
              </p>
            </div>
          </div>
        )}

        {product.specificationImageUrl && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              Specification
            </label>
            <div
              className="relative w-full aspect-video bg-slate-50 rounded-md p-4 cursor-pointer group hover:bg-slate-100 transition-colors"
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
            <label className="text-sm font-medium text-slate-500 uppercase tracking-wide">
              PDF Files
            </label>
            <div className="bg-slate-50 rounded-md p-4 border border-slate-200/50">
              <ul className="space-y-2">
                {product.productFiles.map((f) => {
                  return (
                    <li
                      key={f.id}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-slate-700 line-clamp-1">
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
                        <span className="text-xs text-slate-500">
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
