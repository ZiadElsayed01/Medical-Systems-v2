"use client";

import { Rail } from "@/components/shared/rail";
import { getHeroPhotos } from "@/lib/product-actions";
import { cn } from "@/lib/utils";
import { HeroPhoto } from "@/types/index";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Headset,
  Package,
  Phone,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

const highlights = [
  { Icon: Building2, label: "Trusted partners" },
  { Icon: FileText, label: "Product brochures" },
  { Icon: Headset, label: "Direct support" },
];

interface HeroSliderProps {
  className?: string;
  interval?: number;
}

export function HeroSlider({
  className = "",
  interval = 5000,
}: HeroSliderProps) {
  const [heroMedia, setHeroMedia] = useState<HeroPhoto[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch hero media on component mount
  useEffect(() => {
    const fetchHeroMedia = async () => {
      try {
        const media = await getHeroPhotos();
        // Add mediaType detection based on file extension
        const mediaWithType = media.map((item) => ({
          ...item,
          mediaType: item.photoUrl.match(/\.(mp4|webm|mov|avi)$/i)
            ? ("video" as const)
            : ("image" as const),
        }));
        setHeroMedia(mediaWithType);
      } catch (error) {
        console.error("Error fetching hero media:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroMedia();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (heroMedia.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % heroMedia.length);
      }, interval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [heroMedia.length, interval]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heroMedia.length) % heroMedia.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroMedia.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentMedia = heroMedia[currentIndex];
  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 text-foreground hover:bg-white";

  return (
    <section className={cn("bg-muted py-10 md:py-16", className)}>
      <Rail className="grid items-center gap-10 lg:grid-cols-2">
        {/* Content */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border bg-accent px-4 py-1.5 text-sm font-semibold text-brand">
            <Stethoscope className="size-4" />
            Medical equipment for clinics and hospitals
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-brand-deep md:text-5xl">
            Find Your Medical Products
            <span className="block text-brand">For Your Clinic</span>
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Discover premium medical equipment and solutions tailored for modern
            healthcare facilities. Quality products you can trust.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 px-8 text-base font-semibold">
              <Link href="/products">
                <Package />
                Browse Products
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 border-brand-deep bg-white px-8 text-base font-semibold text-brand-deep hover:text-brand-deep"
            >
              <Link href="/contact">
                <Phone />
                Contact Us
              </Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm">
                <span className="grid size-10 place-items-center rounded-full border bg-white text-brand-deep">
                  <Icon className="size-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Slider: media uploaded from the dashboard */}
        <div
          className={cn(
            "relative aspect-4/3 overflow-hidden rounded-2xl border bg-white shadow-lg",
            isLoading && "animate-pulse",
          )}
        >
          {!isLoading && !currentMedia && (
            <div className="flex size-full items-center justify-center">
              <Image
                src="/logo.png"
                alt="Medical Systems"
                width={183}
                height={99}
                className="h-24 w-auto"
              />
            </div>
          )}

          {/* Main Media Display */}
          {currentMedia &&
            (currentMedia.mediaType === "video" ? (
              <video
                src={currentMedia.photoUrl}
                className="size-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <Image
                src={currentMedia.photoUrl}
                alt={`Hero slide ${currentIndex + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            ))}

          {/* Navigation Controls */}
          {heroMedia.length > 1 && (
            <>
              {/* Previous/Next Buttons */}
              <Button
                onClick={goToPrevious}
                variant="ghost"
                size="icon"
                className={cn(arrow, "left-3")}
                aria-label="Previous slide"
              >
                <ChevronLeft className="size-5" />
              </Button>

              <Button
                onClick={goToNext}
                variant="ghost"
                size="icon"
                className={cn(arrow, "right-3")}
                aria-label="Next slide"
              >
                <ChevronRight className="size-5" />
              </Button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {heroMedia.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full bg-white transition-all",
                      index === currentIndex ? "w-10" : "w-4 opacity-60",
                    )}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </Rail>
    </section>
  );
}
