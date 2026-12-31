"use client";
import { CalendarDays, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { selectPromotedEvents } from "../event-promotions";
import type { CategoryFilter, EventRecord } from "../events.types";
import { EventRow } from "./EventRow";
import { PromotedEventCard } from "./PromotedEventCard";

export function EventResults({
  events,
  category = "all",
  emptyMessage = "No events match those plans — try another search or date.",
  limit,
}: {
  events: EventRecord[];
  category?: CategoryFilter;
  emptyMessage?: string;
  limit?: number;
}) {
  const { unavailable, now, refresh, refreshing } = useEventCatalog();
  if (unavailable)
    return (
      <div role="status" className="py-12 text-center">
        <p>Event feed unavailable. Please try again.</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={refresh}
          disabled={refreshing}
        >
          <RefreshCw /> {refreshing ? "Refreshing…" : "Try again"}
        </Button>
      </div>
    );
  const { promoted, standard } = selectPromotedEvents(events, category, now);
  const featured = promoted.slice(0, limit);
  const rows = standard.slice(
    0,
    limit === undefined ? undefined : Math.max(0, limit - featured.length),
  );
  return featured.length || rows.length ? (
    <>
      {featured.length > 0 && (
        <ul
          aria-label="Promoted events"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {featured.map((event) => (
            <PromotedEventCard key={event.id} event={event} />
          ))}
        </ul>
      )}
      {rows.length > 0 && (
        <ul className="mt-4 border-t border-border">
          {rows.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </ul>
      )}
    </>
  ) : (
    <div className="py-12 text-center">
      <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-accent/10 text-accent">
        <CalendarDays className="size-9" />
      </div>
      <p className="font-serif text-xl italic text-muted-foreground">
        {emptyMessage}
      </p>
    </div>
  );
}
