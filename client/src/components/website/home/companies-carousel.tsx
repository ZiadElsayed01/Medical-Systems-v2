"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Company } from "@/types";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";

interface CompaniesCarouselProps {
  companies: Company[];
  banner: boolean;
}

export function CompaniesCarousel({
  companies,
  banner,
}: CompaniesCarouselProps) {
  const loopCompanies =
    companies.length < 8 ? [...companies, ...companies] : companies;

  return (
    <Carousel
      // Steps one card at a time, so it rests on both edges of the rail.
      opts={{ loop: true, align: "start" }}
      plugins={[
        Autoplay({
          delay: 2500,
          stopOnMouseEnter: true,
          stopOnInteraction: false,
        }),
      ]}
      className="w-full"
    >
      <CarouselContent>
        {loopCompanies.map((company, i) => (
          <CarouselItem
            key={i}
            className="basis-1/2 md:basis-1/4 lg:basis-1/5"
          >
            <Link
              href={"/products?company=" + encodeURIComponent(company.name)}
              className={cn(
                "flex items-center rounded-lg border transition-colors hover:border-primary",
                banner
                  ? "h-16 gap-3 px-3"
                  : "h-40 flex-col justify-center gap-3 p-4 text-center",
              )}
            >
              {company.logoUrl && (
                <Image
                  src={company.logoUrl as string}
                  alt=""
                  width={200}
                  height={200}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={cn(
                    "rounded-md object-contain",
                    banner ? "size-10 shrink-0" : "h-20 w-full",
                  )}
                />
              )}
              <span className="line-clamp-2 text-sm font-medium leading-tight">
                {company.name}
              </span>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
