"use client";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import React from "react";

interface IProps {
  images: string[];
  classNameImage?: string;
  classNameBtnPrevious?: string;
  classNameBtnNext?: string;
  className?: string;
}

const CarouselImageProject = ({
  images,
  className,
  classNameImage,
  classNameBtnNext,
  classNameBtnPrevious,
}: IProps) => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <Carousel
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      className={cn("w-full", className)}
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <Card>
              <CardContent className="flex items-center justify-center select-none">
                <Image
                  src={image}
                  width={1080}
                  height={720}
                  alt={`Project image ${index + 1}`}
                  className={cn(
                    "w-full h-[200px] object-contain rounded-sm",
                    classNameImage
                  )}
                />
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        className={cn(
          "text-black ml-2 transition-all duration-500 hover:cursor-pointer hover:bg-primary-office hover:border-primary-office hover:text-white",
          classNameBtnPrevious
        )}
      />
      <CarouselNext
        className={cn(
          "text-black mr-2 transition-all duration-500 hover:cursor-pointer hover:bg-primary-office hover:border-primary-office hover:text-white",
          classNameBtnNext
        )}
      />
    </Carousel>
  );
};

export default CarouselImageProject;
