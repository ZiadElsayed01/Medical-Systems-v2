import BestSeller from "@/components/website/home/sections/best-seller";
import Partners from "@/components/website/home/sections/partners";
import PartnersProducts from "@/components/website/home/sections/partners-products";
import Space from "@/components/website/home/sections/space";
import { getCompanies } from "@/lib/company-actions";
import { getBestSellerProducts } from "@/lib/product-actions";
import { HeroSlider } from "./../../components/hero-slider";

export default async function Home() {
  const productsPromise = getBestSellerProducts(20);
  const companiesPromise = getCompanies();

  return (
    <>
      <Partners companiesPromise={companiesPromise} banner={true} />

      <HeroSlider />

      <BestSeller productsPromise={productsPromise} />

      <PartnersProducts companiesPromise={companiesPromise} />

      <Space />
    </>
  );
}
