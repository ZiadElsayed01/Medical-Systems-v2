"use client";

import { getHeroPhotos } from "@/lib/product-actions";
import { HeroPhoto } from "@/types/index";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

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

  if (isLoading) {
    return (
      <div
        className={`relative w-full h-screen bg-gray-200 animate-pulse ${className}`}
      ></div>
    );
  }

  if (heroMedia.length === 0) {
    return (
      <div className={`relative w-full min-h-screen bg-primary ${className}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
              Search & Find Your{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Medical Products
              </span>{" "}
              For Your Clinic
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed max-w-lg mx-auto mt-6">
              Discover premium medical equipment and solutions tailored for
              modern healthcare facilities. Quality products you can trust.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentMedia = heroMedia[currentIndex];

  return (
    <div
      className={`relative w-full overflow-hidden ${className} bg-primary/5`}
    >
      {/* Main Media Display */}

      {currentMedia.mediaType === "video" ? (
        <div className="relative w-full lg:h-screen">
          <video
            src={currentMedia.photoUrl}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      ) : (
        <div className="relative h-96 md:h-[500px] lg:h-screen">
          <Image
            src={currentMedia.photoUrl}
            alt={`Hero slide ${currentIndex + 1}`}
            className="w-full h-full"
            fill
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/* Navigation Controls */}
      {heroMedia.length > 1 && (
        <>
          {/* Previous/Next Buttons */}
          <Button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Slide Indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2">
            {heroMedia.map((_, index) => (
              <Button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-10 h-1 rounded-none transition-all ${
                  index === currentIndex
                    ? "bg-white w-10"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
