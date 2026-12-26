"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { links } from "@/constants/navigation-links";
import { cn } from "@/lib/utils";
import type { Company, Contact, HeroPhoto, Product } from "@/types";
import Autoplay from "embla-carousel-autoplay";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { btn, Cup, Rail, SectionTitle, tokens } from "./shared";

const companyHref = (name: string) =>
  `/products?company=${encodeURIComponent(name)}`;

/** Moves one card at a time so it always comes to rest on both edges of the rail. */
const autoplay = (delay: number) =>
  Autoplay({ delay, stopOnMouseEnter: true, stopOnInteraction: false });

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <Rail className="grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block">
          <Button
            asChild
            variant="outline"
            className="h-11 w-72 justify-start gap-2 px-4 text-[15px] font-normal text-muted-foreground"
          >
            <Link href="/products?focus=true">
              <Search className="size-5" />
              Search products...
            </Link>
          </Button>
        </div>
        <Link
          href="/design-demo"
          className="justify-self-start lg:justify-self-center"
        >
          <Image
            src="/logo.png"
            alt="Medical Systems"
            width={183}
            height={99}
            className="h-14 w-auto"
            loading="eager"
          />
        </Link>
        <nav className="hidden items-center justify-end gap-8 lg:flex">
          {links.map((link) => {
            const active = link.href === "/";
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex h-11 items-center text-[17px] font-medium hover:text-primary",
                  active && "text-primary",
                )}
              >
                {link.label}
                <Cup
                  className={cn(
                    "absolute -bottom-0.5 left-1/2 h-2 w-7 -translate-x-1/2 opacity-0 group-hover:opacity-100",
                    active && "opacity-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="size-11 justify-self-end lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          {/* The sheet renders outside the demo wrapper, so it needs the tokens. */}
          <SheetContent className="w-72 gap-1 p-4 pt-14" style={tokens}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            {[...links, { href: "/products?focus=true", label: "Search" }].map(
              (link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-3 text-lg font-medium hover:bg-accent hover:text-primary"
                >
                  {link.label}
                </Link>
              ),
            )}
          </SheetContent>
        </Sheet>
      </Rail>
    </header>
  );
}

function PartnersStrip({ companies }: { companies: Company[] }) {
  const loop = companies.length < 8 ? [...companies, ...companies] : companies;
  return (
    <Rail className="py-4">
      <Carousel
        opts={{ loop: true, align: "start" }}
        plugins={[autoplay(2500)]}
      >
        <CarouselContent>
          {loop.map((company, i) => (
            <CarouselItem
              key={i}
              className="basis-1/2 md:basis-1/4 lg:basis-1/5"
            >
              <Link
                href={companyHref(company.name)}
                className="flex h-16 items-center gap-3 rounded-lg border px-3 hover:border-primary"
              >
                {company.logoUrl && (
                  <Image
                    src={company.logoUrl as string}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-md object-contain"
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
    </Rail>
  );
}

function HeroFrame({ hero }: { hero: HeroPhoto[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (hero.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % hero.length),
      5000,
    );
    return () => window.clearInterval(id);
  }, [hero.length]);

  const current = hero[index];
  if (!current) return null;
  const isVideo = /\.(mp4|webm|mov|avi)$/i.test(current.photoUrl);
  const step = (dir: number) =>
    setIndex((i) => (i + dir + hero.length) % hero.length);

  return (
    <Rail>
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted md:aspect-12/5">
        {isVideo ? (
          <video
            src={current.photoUrl}
            className="size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            key={current.id}
            src={current.photoUrl}
            alt={`Hero slide ${index + 1}`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="object-cover"
          />
        )}
        {hero.length > 1 && (
          <>
            {[-1, 1].map((dir) => (
              <Button
                key={dir}
                variant="ghost"
                onClick={() => step(dir)}
                aria-label={dir < 0 ? "Previous slide" : "Next slide"}
                className={cn(
                  "absolute top-1/2 size-11 -translate-y-1/2 rounded-full bg-white/90 text-foreground hover:bg-white",
                  dir < 0 ? "left-4" : "right-4",
                )}
              >
                {dir < 0 ? (
                  <ChevronLeft className="size-5" />
                ) : (
                  <ChevronRight className="size-5" />
                )}
              </Button>
            ))}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {hero.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full bg-white transition-all",
                    i === index ? "w-10" : "w-4 opacity-60",
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </Rail>
  );
}

function ProductTile({ product }: { product: Product }) {
  const image = product.moreViews[0]?.imageUrl ?? product.specificationImageUrl;
  return (
    <Card className="h-full gap-0 rounded-xl border p-0 shadow-none ring-0 transition-colors hover:border-primary">
      <div className="relative aspect-4/3 bg-white">
        {image && (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain"
          />
        )}
        {product.isBestSeller && (
          <Badge
            variant="outline"
            className="absolute left-3 top-3 gap-1 border-amber-200 bg-amber-100 text-amber-900"
          >
            <Star className="size-3" />
            Best Seller
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-xl font-semibold">{product.name}</h3>
        <p className="line-clamp-2 min-h-11 text-[15px] leading-[22px] text-muted-foreground">
          {product.quickOverview}
        </p>
        <Button asChild className={cn(btn, "mt-2 w-full")}>
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  );
}

function BestSellers({ products }: { products: Product[] }) {
  const items = products.filter((p) => p.isBestSeller);
  const arrow =
    "static size-11 translate-y-0 border bg-white text-primary shadow-none";
  return (
    <section className="mt-12 bg-muted py-12 md:mt-20 md:py-20">
      <Rail>
        <SectionTitle>Medical System&apos;s Best Seller Products</SectionTitle>
        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[autoplay(3500)]}
        >
          <CarouselContent className="-ml-6">
            {items.map((product) => (
              <CarouselItem
                key={product.id}
                className="pl-6 md:basis-1/2 lg:basis-1/4"
              >
                <ProductTile product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious className={arrow} />
            <CarouselNext className={arrow} />
          </div>
        </Carousel>
      </Rail>
    </section>
  );
}

function PartnerProducts({ companies }: { companies: Company[] }) {
  return (
    <section className="py-12 md:py-20">
      <Rail>
        <SectionTitle>Explore Our Partners Products</SectionTitle>
        <div className="flex flex-wrap justify-center gap-6">
          {companies.map((company) => (
            <Card
              key={company.id}
              className="w-full gap-0 rounded-xl border p-0 shadow-none ring-0 transition-colors hover:border-primary sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
            >
              <div className="relative aspect-16/10">
                {company.logoUrl && (
                  <Image
                    src={company.logoUrl as string}
                    alt={company.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-contain"
                  />
                )}
              </div>
              <div className="flex flex-col gap-3 p-4 text-center">
                <h3 className="line-clamp-1 text-xl font-semibold">
                  {company.name}
                </h3>
                <Button asChild variant="outline" className={cn(btn, "w-full")}>
                  <Link href={companyHref(company.name)}>View Products</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Rail>
    </section>
  );
}

function AboutBand() {
  return (
    <Rail className="pb-12 md:pb-20">
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src="/space.jpg"
          alt=""
          fill
          sizes="1216px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-(--brand-deep)/80" />
        <div className="relative flex min-h-96 flex-col items-center justify-center gap-4 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold md:text-5xl">
            We Innovate Global Healthcare
          </h2>
          <p className="max-w-xl text-lg text-white/90">
            We are committed to providing the best healthcare services to our
            patients.
          </p>
          <Button
            asChild
            className="mt-2 h-12 bg-white px-8 text-base text-(--brand-deep) [a]:hover:bg-white/90"
          >
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </Rail>
  );
}

function SiteFooter({ contact }: { contact?: Contact }) {
  const rows = [
    { Icon: Phone, value: contact?.phone },
    { Icon: Mail, value: contact?.email },
    { Icon: MapPin, value: contact?.address },
  ];
  return (
    <footer className="bg-(--brand-deep) text-white">
      <Rail className="grid gap-10 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-4">
        <div>
          <h3 className="text-2xl font-bold">Medical Systems</h3>
          <p className="mt-3 leading-relaxed text-white/70">
            Advancing healthcare through innovative technology and
            compassionate care.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold">Contact Us</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            {rows.map(({ Icon, value }, i) => (
              <li key={i} className="flex gap-3">
                <Icon className="mt-1 size-4 shrink-0 text-white" />
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold">Get in Touch</h4>
          <p className="mt-4 text-white/70">
            Have questions? Our team is ready to help you find the perfect
            medical solutions.
          </p>
          <Button asChild className={cn(btn, "mt-4")}>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </Rail>
      <Rail>
        <p className="border-t border-white/15 py-6 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Medical Systems. All rights reserved.
        </p>
      </Rail>
    </footer>
  );
}

export function HomePreview({
  companies,
  products,
  hero,
  contact,
}: {
  companies: Company[];
  products: Product[];
  hero: HeroPhoto[];
  contact?: Contact;
}) {
  return (
    <>
      <Navbar />
      <PartnersStrip companies={companies} />
      <HeroFrame hero={hero} />
      <BestSellers products={products} />
      <PartnerProducts companies={companies} />
      <AboutBand />
      <SiteFooter contact={contact} />
    </>
  );
}
