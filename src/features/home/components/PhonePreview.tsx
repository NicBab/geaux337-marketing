"use client";
import { CalendarDays, Heart, MapPin, Ticket, Search } from "lucide-react";
import Link from "next/link";
import { useEventCatalog } from "@/features/events/hooks/useEventCatalog";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatShortDay } from "@/lib/dates";

// Illustrative phone frame, populated only with real public events or saved records.
export function PhonePreview({
  screen,
}: {
  screen: "discover" | "map" | "saved" | "ticket";
}) {
  const { events, saved, unavailable } = useEventCatalog();
  const items = screen === "saved" ? saved.events : events;
  const Icon =
    screen === "saved"
      ? Heart
      : screen === "map"
        ? MapPin
        : screen === "ticket"
          ? Ticket
          : CalendarDays;
  return (
    <div className="relative mx-auto aspect-[9/19] w-full max-w-[290px] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl">
      <div className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="size-full overflow-hidden rounded-[1.9rem] bg-background p-4 pt-10 text-foreground">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          App preview
        </p>
        <div className="mt-2 flex items-center gap-2">
          <Icon className="size-5 text-primary" />
          <p className="font-display text-2xl uppercase">
            {screen === "saved"
              ? "Saved plans"
              : screen === "map"
                ? "Events nearby"
                : screen === "ticket"
                  ? "Tickets"
                  : "Explore"}
          </p>
        </div>
        {screen === "discover" && (
          <div className="mt-3 flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs text-muted-foreground">
            <Search className="size-3.5" />
            Find your next event
          </div>
        )}
        {screen === "ticket" ? (
          <div className="mt-8 rounded-xl border border-border p-4">
            <Ticket className="size-8 text-primary" />
            <p className="mt-3 font-semibold">
              Tickets through event organizers
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Get admission using the ticket link on an event. Native ticketing
              is coming later.
            </p>
          </div>
        ) : screen === "map" ? (
          <div className="mt-8 rounded-xl border border-border p-4">
            <MapPin className="size-10 text-primary" />
            <p className="mt-4 font-semibold">
              {
                events.filter(
                  (e) => e.latitude !== null && e.longitude !== null,
                ).length
              }{" "}
              mapped events
            </p>
            <Link
              href="/map"
              className="mt-3 inline-block text-sm text-primary underline"
            >
              Explore the live map
            </Link>
          </div>
        ) : items.length ? (
          items.slice(0, 3).map((e) => (
            <Link
              href={"/events/" + e.id}
              key={e.id}
              className="mt-3 block overflow-hidden rounded-xl bg-card shadow-sm"
            >
              <MediaImage
                src={e.image_thumbnail_url ?? e.image_url}
                alt={e.title}
                className="h-20 w-full"
              />
              <div className="p-2">
                <p className="truncate text-xs font-bold">{e.title}</p>
                <p className="text-[10px] text-muted-foreground">
                  {formatShortDay(e.start_time)} · {e.city}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p className="mt-8 text-sm text-muted-foreground">
            {unavailable
              ? "Live events unavailable."
              : screen === "saved"
                ? "Save events to see them here."
                : "New events will appear here."}
          </p>
        )}
      </div>
    </div>
  );
}
