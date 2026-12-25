"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import {
  formatShortDay,
  formatTime,
  priceLabel,
  eventPhase,
} from "@/lib/dates";
import { categoryLabel } from "../event-categories";
import type { EventRecord } from "../events.types";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventEngagement } from "../hooks/useEventEngagement";
import { recordEngagement } from "../api/event-engagement";
import FavoriteButton from "./FavoriteButton";
export function EventDetail({ event }: { event: EventRecord }) {
  const { now, ids, toggle } = useEventCatalog();
  const phase = eventPhase(event, now);
  useEventEngagement(event.id, phase !== "archived");
  if (phase === "archived")
    return (
      <section className="mx-auto min-h-[60vh] max-w-7xl px-5 pt-32">
        <h1 className="font-display text-5xl uppercase">
          Event no longer available.
        </h1>
        <Link
          href="/events"
          className="mt-6 inline-block text-primary underline"
        >
          Explore events
        </Link>
      </section>
    );
  const category = categoryLabel(event.category, event.categoryLabel);
  const location = [event.venue_name, event.address, event.city, "Louisiana"]
    .filter(Boolean)
    .join(", ");
  return (
    <>
      <PageHero
        eyebrow={`${category} · ${event.city}${phase === "passed" ? " · Passed" : ""}`}
        title={event.title}
        intro={`${event.venue_name} · ${formatShortDay(event.start_time)}`}
        image={event.image_detail_url ?? event.image_url}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Link
            href={`/events?cat=${event.category}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <ArrowLeft className="size-4" /> More {category.toLowerCase()}{" "}
            events
          </Link>
          <div className="mt-8 flex items-center justify-between">
            <h2 className="font-display text-4xl uppercase">Make a plan.</h2>
            <FavoriteButton
              active={ids.has(event.id)}
              onClick={() => toggle(event.id)}
              label={event.title}
              className="border border-border"
              size="lg"
            />
          </div>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {[
              {
                icon: CalendarDays,
                label: "Date",
                value: formatShortDay(event.start_time),
              },
              {
                icon: Clock,
                label: "Time",
                value:
                  formatTime(event.start_time) +
                  (event.end_time ? ` – ${formatTime(event.end_time)}` : ""),
              },
              { icon: MapPin, label: "Location", value: location },
              {
                icon: Ticket,
                label: "Admission",
                value: priceLabel(event.price),
              },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 py-5">
                <Icon className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <dt className="text-xs font-semibold uppercase text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1 text-lg">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <Button asChild variant="outline" className="mt-6">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.latitude !== null && event.longitude !== null ? `${event.latitude},${event.longitude}` : location)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin /> Find the venue <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div className="self-start border-t-4 border-accent pt-8">
          <p className="text-xs font-semibold uppercase text-primary">
            {event.organizer ? `Hosted by ${event.organizer}` : "Event details"}
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase">
            Your next good time.
          </h2>
          <p className="mt-5 whitespace-pre-wrap break-words text-muted-foreground">
            {event.description}
          </p>
          {event.age_info && <p className="mt-4 text-sm">{event.age_info}</p>}
          {phase === "passed" ? (
            <p className="mt-6 font-semibold">This event has passed.</p>
          ) : (
            event.ticket_url && (
              <Button asChild size="lg" className="mt-8">
                <a
                  href={event.ticket_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordEngagement(event.id, "TICKET_CLICK")}
                >
                  Get tickets <ArrowUpRight />
                </a>
              </Button>
            )
          )}
          {event.website_url && (
            <Button asChild variant="outline" className="mt-4 ml-2">
              <a
                href={event.website_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website <ArrowUpRight />
              </a>
            </Button>
          )}
        </div>
      </section>
    </>
  );
}
