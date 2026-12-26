// THROWAWAY design demo. Delete the whole `design-demo` folder once the design is approved.
import { getCompanies } from "@/lib/company-actions";
import { getContact } from "@/lib/contact-actions";
import {
  getBestSellerProducts,
  getDashboardStats,
  getHeroPhotos,
} from "@/lib/product-actions";
import { Roboto, Roboto_Condensed } from "next/font/google";
import { DemoShell } from "./_components/demo-shell";

export const dynamic = "force-dynamic";

const body = Roboto({ subsets: ["latin"] });
const head = Roboto_Condensed({ subsets: ["latin"], variable: "--font-head" });

export default async function DesignDemoPage() {
  const [companies, products, hero, contact, stats] = await Promise.all([
    getCompanies(),
    getBestSellerProducts(20),
    getHeroPhotos(),
    getContact(),
    getDashboardStats(),
  ]);

  return (
    <div className={`${body.className} ${head.variable}`}>
      <DemoShell
        companies={companies}
        products={products.data}
        hero={hero}
        contact={contact[0]}
        stats={stats}
      />
    </div>
  );
}
