"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Company } from "@/types";
import Autoscroll from "embla-carousel-auto-scroll";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

interface CompaniesCarouselProps {
  companies: Company[];
  banner: boolean;
}

export function CompaniesCarousel({
  companies,
  banner,
}: CompaniesCarouselProps) {
  const reduceMotion = useReducedMotion();
  const loopCompanies =
    companies.length < 8 ? [...companies, ...companies] : companies;

  return (
    <Carousel
      opts={{
        loop: true,
      }}
      plugins={[Autoscroll(), Autoplay({ delay: 1000 })]}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {loopCompanies.map((company, i) => (
          <CarouselItem
            key={i}
            className={`pl-2 basis-full md:basis-1/5 ${banner ? "h-20" : ""}`}
          >
            <Link href={"/products?company=" + encodeURIComponent(company.name)}>
              {reduceMotion ? (
                <div
                  className={`relative flex ${banner ? "h-20" : ""} items-center justify-center`}
                >
                  {company.logoUrl && (
                    <Image
                      src={company.logoUrl as string}
                      alt={company.name}
                      width={200}
                      height={200}
                      loading={i === 0 ? "eager" : "lazy"}
                      className={`cursor-pointer object-cover`}
                    />
                  )}
                </div>
              ) : (
                <motion.div
                  className="relative flex items-center justify-center"
                  initial={{ opacity: 0.5, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.35,
                    delay: (i % 5) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {company.logoUrl && (
                    <Image
                      src={company.logoUrl as string}
                      alt={company.name}
                      width={200}
                      height={200}
                      loading={i === 0 ? "eager" : "lazy"}
                      className={`object-contain ${
                        banner
                          ? "h-20 grayscale-75 hover:grayscale-0 transition-all duration-300"
                          : "h-35"
                      }`}
                    />
                  )}
                </motion.div>
              )}
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
