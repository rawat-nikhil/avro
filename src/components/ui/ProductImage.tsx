import Image from "next/image";
import { cn } from "@/lib/cn";

export function ProductImage({
  src,
  alt,
  width,
  height,
  priority,
  className,
  shadow = true,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  shadow?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={cn(
        "h-auto w-full max-w-full object-contain",
        shadow && "shadow-product",
        className,
      )}
    />
  );
}
