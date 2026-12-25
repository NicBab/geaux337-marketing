import { Eyebrow } from "@/components/ui/Eyebrow";
import { MarketingImage } from "@/components/ui/MarketingImage";
import { img } from "@/config/site-images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-ink-foreground">
      <MarketingImage
        src={img.hero}
        alt="Crowd dancing to a zydeco band at a night festival in downtown Lafayette"
        fetchPriority="high"
        className="animate-kenburns absolute inset-0 size-full object-cover"
      />
      <div className="scrim absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-14">
        <Eyebrow className="animate-rise text-accent">
          Lafayette · Acadiana · Est. in the 337
        </Eyebrow>
        <h1 className="animate-rise mt-5 font-display text-6xl sm:text-7xl leading-[0.85] uppercase md:text-[9.5rem]">
          Your City.
          <br />
          Your Plans.
          <br />
          <span className="text-accent">Your 337.</span>
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="animate-rise max-w-xl font-serif text-xl italic opacity-90 md:text-2xl">
            From Friday night live music to Sunday morning markets, discover
            everything happening around Acadiana — all in one place.
          </p>
          <div className="animate-rise flex flex-wrap gap-3">
            <a
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground transition hover:brightness-110"
            >
              Join Geaux337 <ArrowRight className="size-5" />
            </a>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/40 px-7 py-4 font-semibold transition hover:bg-ink-foreground/10"
            >
              Find Your Next Adventure
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
