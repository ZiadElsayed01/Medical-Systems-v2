import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsCarouselSkeleton() {
  return (
    <Carousel className="w-full">
      <CarouselContent className="mx-auto px-12">
        {Array.from({ length: 3 }).map((_, index) => (
          <CarouselItem
            key={index}
            className="basis-full md:basis-1/2 lg:basis-1/4"
          >
            <Card className="overflow-hidden h-96 border-0 mx-1 gap-0 mb-5 p-0">
              {/* Image Skeleton */}
              <div className="relative aspect-square overflow-hidden">
                <Skeleton className="w-full h-full" />
              </div>

              <CardContent className="py-4 flex flex-col gap-2">
                {/* Title */}
                <Skeleton className="h-6 w-3/4" />

                {/* quickOverview */}
                <Skeleton className="h-5 w-full" />

                {/* description */}
                <Skeleton className="h-5 w-5/6" />
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
