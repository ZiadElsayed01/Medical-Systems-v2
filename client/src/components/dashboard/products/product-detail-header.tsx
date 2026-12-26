"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteProduct } from "@/lib/product-actions";
import { Product } from "@/types";
import { ArrowLeft, Edit, Star, Trash2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface ProductDetailHeaderProps {
  product: Product;
  showActions?: boolean;
  backHref?: string;
  backLabel?: string;
}

export function ProductDetailHeader({
  product,
  showActions = true,
  backHref = "/dashboard/products",
  backLabel = "Back to Products",
}: ProductDetailHeaderProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully");
      router.push("/dashboard/products");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div>
      {/* Back Button */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href={backHref} prefetch={true}>
            <Button
              variant="outline"
              size="sm"
              className="hover:border-primary"
            >
              <ArrowLeft />
              {backLabel}
            </Button>
          </Link>
        </div>
      </div>

      {/* Product Title Section */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Card className="p-5 md:p-8">
          <div className="flex items-start flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <h1 className="text-2xl font-bold md:text-4xl">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground">
                {product.quickOverview}
              </p>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium border bg-accent text-primary">
                  {product.companyName}
                </span>
                {product.isBestSeller && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium bg-amber-100 text-amber-900 border border-amber-200">
                    <Star className="h-4 w-4" />
                    Best Seller
                  </span>
                )}
              </div>
            </div>

            {showActions && (
              <div className="flex flex-wrap flex-row gap-4 mt-4 lg:mt-0">
                <Link
                  href={`/dashboard/products/${product.id}/edit`}
                  className="flex-1"
                >
                  <Button size="lg" className="w-full">
                    <Edit />
                    Edit Product
                  </Button>
                </Link>
                <Button
                  variant="destructive"
                  size="lg"
                  onClick={() => void handleDelete(product.id)}
                  className="flex-1"
                >
                  <Trash2 />
                  Delete Product
                </Button>
              </div>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
