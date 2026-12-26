"use client";

import { toImageSrc } from "@/lib/media";
import type { Product } from "@/types";
import { ArrowRight, Images } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { use, useCallback, useEffect, useMemo, useState } from "react";

const AUTOPLAY_MS = 5500;

function slidesFromBestSellers(products: Product[]) {
  const rows: { id: number; src: string; alt: string }[] = [];
  for (const p of products) {
    if (!p.isBestSeller) continue;
    const raw = p.moreViews[0]?.imageUrl ?? p.specificationImageUrl;
    const src = toImageSrc(raw);
    if (src) rows.push({ id: p.id, src, alt: p.name });
  }
  return rows;
}

const contentVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface HeroProps {
  productsPromise: Promise<Product[]>;
}

export default function Hero({ productsPromise }: HeroProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const products = use(productsPromise);
  const slides = useMemo(() => slidesFromBestSellers(products), [products]);

  const activeIndex = useMemo(() => {
    if (slides.length === 0) return 0;
    return Math.min(Math.max(0, index), slides.length - 1);
  }, [index, slides.length]);

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => {
        const n = slides.length;
        if (n === 0) return 0;
        const cur = Math.min(Math.max(0, i), n - 1);
        return (cur + dir + n) % n;
      });
    },
    [slides.length],
  );

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [go, reduceMotion, slides.length]);

  const current = slides.length > 0 ? slides[activeIndex] : undefined;
  const hasSlides = slides.length > 0;

  return (
    <section className="relative z-10 min-h-screen overflow-hidden bg-[#449bdb]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-0 h-[min(85vh,720px)] w-[min(90vw,640px)] rounded-[45%] bg-sky-300/25 blur-3xl" />
        <div className="absolute right-[1%] top-0 h-96 w-96 rounded-full bg-[#b3d5ef]/90 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-64 w-96 rotate-12 rounded-[100%] bg-white/10 blur-2xl" />
        {!reduceMotion && (
          <motion.div
            className="absolute left-0 top-1/4 h-[520px] w-[520px] rounded-full bg-white/40 blur-3xl"
            animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-6">
          <motion.div
            className="flex w-full justify-center lg:justify-start"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: reduceMotion ? 0 : 0.08,
            }}
          >
            <div className="relative w-full max-w-lg">
              <div className="relative mx-auto aspect-square max-h-[min(400px,62vh)] w-full sm:max-h-[440px]">
                <div className="absolute inset-0" />
                <div className="relative h-full overflow-hidden">
                  {hasSlides && current ? (
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={current.id}
                        className="absolute inset-0"
                        initial={
                          reduceMotion ? false : { opacity: 0, scale: 1.04 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          reduceMotion ? undefined : { opacity: 0, scale: 0.98 }
                        }
                        transition={{
                          duration: reduceMotion ? 0 : 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Image
                          src={current.src}
                          alt={current.alt}
                          fill
                          sizes="(max-width: 1024px) 90vw, 480px"
                          className="object-cover"
                          priority={activeIndex === 0}
                          loading="eager"
                        />
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/5 px-6 text-center"
                      role="status"
                      aria-label="No featured product images"
                    >
                      <Images
                        className="h-14 w-14 text-white/40"
                        strokeWidth={1.25}
                        aria-hidden
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col justify-center text-center lg:max-w-none lg:text-left"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex w-fit mx-auto lg:mx-0 rounded-md border border-white/35 bg-white/10 px-4 py-2 text-xs font-medium text-white/95 backdrop-blur-sm sm:text-sm"
            >
              Medical Equipment Solutions
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-5 text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              Search & Find Your{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Medical Products
              </span>{" "}
              For Your Clinic
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl"
            >
              Discover premium medical equipment and solutions tailored for
              modern healthcare facilities. Quality products you can trust.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-colors sm:px-10 sm:py-4 sm:text-base"
              >
                Browse Products
                <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md border border-white bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/50 sm:px-10 sm:py-4 sm:text-base"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
