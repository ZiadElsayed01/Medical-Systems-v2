import { Router, type Request, type Response } from "express";
import type mongoose from "mongoose";
import type { DashboardStatsDTO, ProductStatus } from "../../types/contracts";
import { sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { CompanyModel } from "../companies/company.model";
import { HeroPhotoModel } from "../hero-photos/hero-photo.model";
import { ProductModel } from "../products/product.model";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const [totalCompanies, totalHeroMedia, productAgg] = await Promise.all([
      CompanyModel.countDocuments(),
      HeroPhotoModel.countDocuments(),
      ProductModel.aggregate<{
        totals: Array<{ count: number }>;
        bestSellers: Array<{ count: number }>;
        byStatus: Array<{ _id: ProductStatus; count: number }>;
        perCompany: Array<{
          _id: mongoose.Types.ObjectId;
          companyName: string;
          count: number;
        }>;
      }>([
        {
          $facet: {
            totals: [{ $count: "count" }],
            bestSellers: [
              { $match: { isBestSeller: true } },
              { $count: "count" },
            ],
            byStatus: [
              { $group: { _id: "$productStatus", count: { $sum: 1 } } },
            ],
            perCompany: [
              {
                $group: {
                  _id: "$companyId",
                  companyName: { $first: "$companyName" },
                  count: { $sum: 1 },
                },
              },
              { $sort: { count: -1 } },
            ],
          },
        },
      ]),
    ]);

    const facet = productAgg[0];
    const productsByStatus: Record<ProductStatus, number> = {
      AVAILABLE: 0,
      OUT_OF_STOCK: 0,
      DISCONTINUED: 0,
    };

    for (const row of facet?.byStatus ?? []) {
      if (row._id in productsByStatus) {
        productsByStatus[row._id] = row.count;
      }
    }

    const stats: DashboardStatsDTO = {
      totalProducts: facet?.totals?.[0]?.count ?? 0,
      totalCompanies,
      totalBestSellers: facet?.bestSellers?.[0]?.count ?? 0,
      totalHeroMedia,
      productsByStatus,
      productsPerCompany: (facet?.perCompany ?? []).map((r) => ({
        companyId: r._id.toString(),
        companyName: r.companyName,
        count: r.count,
      })),
    };

    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    sendSuccess(req, res, stats, "Dashboard stats retrieved successfully");
  }),
);

export const statsRoutes = router;
