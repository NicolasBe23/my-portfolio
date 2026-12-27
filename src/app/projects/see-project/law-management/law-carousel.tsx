"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const carouselImages = [
  "/images/law-management-01.png",
  "/images/law-management-02.png",
  "/images/law-management-03.png",
  "/images/law-management-04.png",
  "/images/law-management-05.png",
  "/images/law-management-06.png",
];

export default function LawManagementCarousel({ title }: { title: string }) {
  return (
    <div className="flex justify-center w-full">
      <Carousel
        className="w-full max-w-[72rem]"
        opts={{
          align: "start",
          loop: true,
          skipSnaps: false,
          dragFree: false,
        }}
      >
        <CarouselContent>
          {carouselImages.map((imageSrc, index) => (
            <CarouselItem key={imageSrc}>
              <div className="p-1">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-center p-0">
                    <Image
                      src={imageSrc}
                      alt={`${title} - Screenshot ${index + 1}`}
                      width={1200}
                      height={675}
                      sizes="(max-width: 640px) 90vw, (max-width: 1023px) 85vw, 72vw"
                      className="block h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="border-slate-200 bg-white text-slate-800 hover:bg-emerald-50 hover:text-emerald-900" />
        <CarouselNext className="border-slate-200 bg-white text-slate-800 hover:bg-emerald-50 hover:text-emerald-900" />
      </Carousel>
    </div>
  );
}
