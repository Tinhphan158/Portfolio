import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

interface IProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

const ImageCustome = ({ src, alt, height, width, className }: IProps) => {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      className={cn(`w-[${width}px] h-[${height}px] object-cover`, className)}
      alt={alt}
    />
  );
};

export default ImageCustome;
