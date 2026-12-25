import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { MarketingImage } from "./MarketingImage";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image?: string;
}) {
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink text-ink-foreground">
      <MarketingImage
        src={image}
        alt=""
        fetchPriority="high"
        className="animate-kenburns absolute inset-0 size-full object-cover opacity-70"
      />
      <div className="scrim absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-16">
        <Eyebrow className="animate-rise text-accent">{eyebrow}</Eyebrow>
        <h1 className="animate-rise mt-4 max-w-5xl font-display text-6xl leading-[0.9] uppercase md:text-8xl break-words">
          {title}
        </h1>
        <p className="animate-rise mt-6 max-w-xl text-lg opacity-85">{intro}</p>
      </div>
    </section>
  );
}
