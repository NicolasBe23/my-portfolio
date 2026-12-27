"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const carouselImages = [
  "/images/movie-app-mobile-1.jpg",
  "/images/movie-app-mobile-2.jpg",
  "/images/movie-app-mobile-3.jpg",
  "/images/movie-app-mobile-4.jpg",
];

export default function MovieAppCarousel({ title }: { title: string }) {
  return (
    <div className="flex justify-center w-full">
      <Carousel
        className="w-full max-w-[72rem]"
        opts={{
          align: "start",
          loop: true,
          skipSnaps: false,
          dragFree: true,
        }}
      >
        <CarouselContent>
          {carouselImages.map((imageSrc, index) => (
            <CarouselItem key={imageSrc} className="basis-1/3">
              <Image
                src={imageSrc}
                alt={`${title} - Screenshot ${index + 1}`}
                width={739}
                height={1600}
                sizes="(max-width: 767px) calc((100vw - 32px) / 3), (max-width: 1155px) calc((100vw - 256px) / 3), 300px"
                className="h-auto w-full max-w-[300px] rounded-xl border border-slate-200 bg-white"
                preload={index === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
