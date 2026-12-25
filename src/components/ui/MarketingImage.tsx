"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/class-names";

type Props = Omit<
  ComponentProps<typeof Image>,
  "src" | "width" | "height" | "fill" | "unoptimized"
> & { src?: string };

// Missing source-export photography must never be replaced with invented event photos.
export function MarketingImage({ src, className, alt = "", ...props }: Props) {
  const [failed, setFailed] = useState<string | undefined>();
  if (!src || failed === src)
    return (
      <div
        aria-hidden="true"
        className={cn("marketing-media-fallback", className)}
      />
    );
  // Owned editorial photographs and managed event images are served as supplied.
  return (
    <Image
      {...props}
      unoptimized
      width={1600}
      height={900}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(src)}
    />
  );
}
