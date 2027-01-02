"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MarketingImage } from "@/components/ui/MarketingImage";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { eventDisplayStatus, eventPhase } from "@/lib/dates";
import type { EventRecord } from "../events.types";

function categoryEventImages(events: EventRecord[], now: number) {
  const selected = new Map<
    string,
    { image: string; priority: number; nextStart: number; id: string }
  >();

  for (const event of events) {
    const image =
      event.image_detail_url || event.image_url || event.image_thumbnail_url;
    if (
      !image ||
      event.status === "passed" ||
      eventPhase(event, now) !== "upcoming"
    ) {
      continue;
    }

    const status = eventDisplayStatus(event, now);
    const priority =
      status === "now"
        ? 0
        : status === "soon"
          ? 1
          : status === "today" || status === "tonight"
            ? 2
            : status === "tomorrow"
              ? 3
              : 4;
    const starts = event.schedule?.length
      ? event.schedule.map((slot) => Date.parse(slot.startsAt))
      : [Date.parse(event.start_time)];
    const nextStart =
      status === "now"
        ? now
        : Math.min(...starts.filter((start) => start > now));
    if (!Number.isFinite(nextStart)) continue;

    const previous = selected.get(event.category);
    if (
      !previous ||
      priority < previous.priority ||
      (priority === previous.priority &&
        (nextStart < previous.nextStart ||
          (nextStart === previous.nextStart && event.id < previous.id)))
    ) {
      selected.set(event.category, {
        image,
        priority,
        nextStart,
        id: event.id,
      });
    }
  }

  return selected;
}

function categoryArt(img: {
  music?: string;
  food?: string;
  festival?: string;
  nightlife?: string;
  family?: string;
  market?: string;
  outdoor?: string;
}): Record<string, { image?: string; blurb: string }> {
  return {
    music: { image: img.music, blurb: "Zydeco, Cajun, blues & brass" },
    food: { image: img.food, blurb: "Boils, boudin & pop-ups" },
    festivals: { image: img.festival, blurb: "Every weekend, somewhere" },
    nightlife: { image: img.nightlife, blurb: "Downtown after dark" },
    family: { image: img.family, blurb: "Markets, parks & kid stuff" },
    arts: { image: img.market, blurb: "Makers, art & culture" },
    sports: { image: img.outdoor, blurb: "Game days & outdoor adventures" },
  };
}
export function CategoryMosaic({
  images,
}: {
  images: Parameters<typeof categoryArt>[0];
}) {
  const { categories: catalog, events, now } = useEventCatalog();
  const eventImages = categoryEventImages(events, now);
  const art = categoryArt(images);
  const categories = [...catalog]
    .sort(
      (a, b) =>
        (Object.hasOwn(art, a.id) ? Object.keys(art).indexOf(a.id) : 99) -
        (Object.hasOwn(art, b.id) ? Object.keys(art).indexOf(b.id) : 99),
    )
    .map((category) => ({
      ...category,
      ...(Object.hasOwn(art, category.id)
        ? art[category.id]
        : { image: undefined, blurb: "" }),
    }));
  if (!categories.length) return null;
  return (
    <section className="bg-ink py-24 text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5">
        <Eyebrow className="text-accent">Explore by vibe</Eyebrow>
        <h2 className="mt-3 max-w-3xl font-display text-5xl uppercase md:text-7xl">
          Pick your kind of good time.
        </h2>
        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              href={`/events?cat=${c.id}`}
              className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "md:row-span-2" : ""}`}
            >
              <MarketingImage
                src={eventImages.get(c.id)?.image ?? c.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full rounded-xl object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="scrim absolute inset-0" />
              <div className="absolute inset-x-4 bottom-4">
                <h3
                  className={`font-display uppercase ${i === 0 ? "text-6xl" : "text-3xl"}`}
                >
                  {c.label}
                </h3>
                <p className="text-sm opacity-80">{c.blurb}</p>
              </div>
              <ArrowUpRight className="absolute top-4 right-4 size-6 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
