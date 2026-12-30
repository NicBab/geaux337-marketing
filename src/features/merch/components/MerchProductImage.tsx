import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { MerchImage } from "../merch.types";

export function MerchProductImage({ image }: { image?: MerchImage }) {
  if (!image)
    return (
      <div className="flex aspect-square flex-col items-center justify-center gap-2 bg-muted text-center text-xs text-muted-foreground">
        <ImageOff className="size-6" aria-hidden />
        Product photo coming soon
      </div>
    );
  const c = image.crop;
  return (
    <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#242220]">
      {c ? (
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: c.width / c.height,
            width:
              c.width >= c.height ? "100%" : `${(100 * c.width) / c.height}%`,
          }}
        >
          <Image
            unoptimized
            src={image.src}
            alt={image.alt}
            width={c.sourceWidth}
            height={c.sourceHeight}
            className="absolute max-w-none"
            style={{
              width: `${(100 * c.sourceWidth) / c.width}%`,
              height: `${(100 * c.sourceHeight) / c.height}%`,
              left: `${(-100 * c.x) / c.width}%`,
              top: `${(-100 * c.y) / c.height}%`,
            }}
          />
        </div>
      ) : (
        <Image
          unoptimized
          src={image.src}
          alt={image.alt}
          width={800}
          height={800}
          className="size-full object-contain"
        />
      )}
    </div>
  );
}
