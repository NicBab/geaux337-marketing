"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { EventRecord } from "../events.types";
import { PromotedEventCard } from "./PromotedEventCard";

function PromotedEventCarouselContent({ events }: { events: EventRecord[] }) {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", loop: false });
  const [selected, setSelected] = useState(0);
  const [thumbsRef, thumbsApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    dragFree: true,
  });

  useEffect(() => {
    if (!api) return;
    function syncSelection() {
      if (!api) return;
      const index = api.selectedScrollSnap();
      setSelected(index);
      thumbsApi?.scrollTo(index);
    }
    syncSelection();
    api.on("select", syncSelection).on("reInit", syncSelection);
    return () => {
      api.off("select", syncSelection).off("reInit", syncSelection);
    };
  }, [api, thumbsApi]);

  return (
    <section
      aria-label="Promoted events"
      aria-roledescription="carousel"
      className="mt-4 min-w-0 max-w-[480px] sm:max-w-[340px]"
    >
      <div
        ref={events.length > 1 ? viewportRef : undefined}
        className="overflow-hidden"
      >
        <ul className="flex touch-pan-y gap-3 [&>li]:min-w-0 [&>li]:shrink-0 [&>li]:basis-full">
          {events.map((event) => (
            <PromotedEventCard key={event.id} event={event} />
          ))}
        </ul>
      </div>
      {events.length > 1 && (
        <div ref={thumbsRef} className="mt-2 overflow-hidden">
          <div className="flex touch-pan-y gap-2">
            {events.map((event, index) => (
              <button
                key={event.id}
                type="button"
                aria-label={`Show ${event.title}`}
                aria-current={selected === index ? "true" : undefined}
                onClick={() => api?.scrollTo(index)}
                className={`relative aspect-video w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  selected === index
                    ? "border-brand"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <MediaImage
                  src={event.image_url}
                  alt=""
                  className="block h-full w-full"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function PromotedEventCarousel(props: { events: EventRecord[] }) {
  return (
    <PromotedEventCarouselContent
      key={JSON.stringify(props.events.map((event) => event.id))}
      {...props}
    />
  );
}
