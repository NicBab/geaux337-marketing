import Image from "next/image";
import { img } from "@/config/site-images";

export function Marquee() {
  return (
    <section
      aria-label="Good times across Acadiana"
      className="overflow-hidden bg-accent py-4 text-accent-foreground"
    >
      <div
        data-testid="yellow-banner-track"
        className="animate-marquee flex w-max font-display text-2xl whitespace-nowrap uppercase"
        aria-hidden
      >
        {Array.from({ length: 2 }, (_, k) => (
          <div key={k} className="flex shrink-0 items-center">
            {[
              "Zydeco",
              "Crawfish boils",
              "Festivals",
              "Dance halls",
              "Bayou paddles",
              "Makers markets",
              "Game days",
              "Late nights",
            ].map((word) => (
              <span key={word} className="inline-flex items-center gap-8 pr-8">
                {word}
                <Image
                  src={img.logo}
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 shrink-0 object-contain brightness-0"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
