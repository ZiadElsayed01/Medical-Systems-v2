import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompaniesCarouselSkeleton() {
  return (
    <Carousel className="w-full">
      <CarouselContent className="flex items-center justify-center">
        {Array.from({ length: 6 }).map((_, index) => (
          <CarouselItem
            key={index}
            className="basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/6"
          >
            <Skeleton className=" bg-gray-200 border w-60 h-20 mb-4 rounded-md animate-pulse" />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
