"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatMonthDay, formatTime } from "@/lib/dates";
import type { EventRecord } from "../events.types";
import { PromotedEventCard } from "./PromotedEventCard";

export function PromotedEventCarousel({ events }: { events: EventRecord[] }) {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", loop: false });
  const [thumbRef, thumbApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    dragFree: true,
  });
  const subscribe = useCallback(
    (notify: () => void) => {
      api?.on("select", notify).on("reInit", notify);
      return () => {
        api?.off("select", notify).off("reInit", notify);
      };
    },
    [api],
  );
  const getSelected = useCallback(() => api?.selectedScrollSnap() ?? 0, [api]);
  const selected = useSyncExternalStore(subscribe, getSelected, () => 0);

  useEffect(() => {
    thumbApi?.scrollTo(selected);
  }, [thumbApi, selected]);

  return (
    <section
      aria-label="Promoted events"
      aria-roledescription="carousel"
      className="mt-4 min-w-0"
    >
      <div ref={viewportRef} className="overflow-hidden">
        <ul className="flex touch-pan-y gap-3">
          {events.map((event, index) => (
            <PromotedEventCard
              key={event.id}
              event={event}
              active={selected === index}
            />
          ))}
        </ul>
      </div>
      {events.length > 1 && (
        <div className="mt-2 flex min-w-0 items-center gap-3">
          <div ref={thumbRef} className="min-w-0 flex-1 overflow-hidden">
            <div className="flex touch-pan-y gap-2 py-0.5">
              {events.map((event, index) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Show ${event.title}, ${formatMonthDay(event.start_time)} ${formatTime(event.start_time)}`}
                  aria-pressed={selected === index}
                  title={event.title}
                  className={`flex h-12 flex-[0_0_auto] items-center gap-2 overflow-hidden rounded-lg border p-1 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === index ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/60"}`}
                >
                  <div className="h-full w-14 shrink-0 overflow-hidden rounded bg-muted">
                    <MediaImage
                      src={event.image_thumbnail_url ?? event.image_url}
                      alt=""
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="pr-1 text-[11px] leading-snug">
                    <span className="block font-semibold text-foreground">
                      {formatMonthDay(event.start_time)}
                    </span>
                    <span className="block text-muted-foreground">
                      {formatTime(event.start_time)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-8"
              aria-label="Previous promoted event"
              disabled={!api || selected === 0}
              onClick={() => api?.scrollPrev()}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-8"
              aria-label="Next promoted event"
              disabled={!api || selected >= events.length - 1}
              onClick={() => api?.scrollNext()}
            >
              <ChevronRight />
            </Button>
          </div>
          <span className="sr-only" aria-live="polite">
            {selected + 1} of {events.length} promoted events
          </span>
        </div>
      )}
    </section>
  );
}
