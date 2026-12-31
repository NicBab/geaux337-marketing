"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import {
  scheduleDateLabel,
  scheduleHasMultipleDays,
  scheduleTimeLabel,
} from "@/lib/dates";
import { categoryLabel } from "../event-categories";
import type { EventRecord } from "../events.types";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { EventAdmissionBadges, EventStatusBadge } from "./EventBadges";
import FavoriteButton from "./FavoriteButton";

export function PromotedEventCard({ event }: { event: EventRecord }) {
  const { now, ids, toggle } = useEventCatalog();
  return (
    <li className="group relative overflow-hidden rounded-2xl border border-accent/70 bg-card">
      <Link href={"/events/" + event.id} className="block">
        <div className="aspect-video overflow-hidden bg-muted">
          <MediaImage
            src={event.image_url ?? event.image_thumbnail_url}
            alt={event.title}
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="space-y-2 p-4 sm:p-5">
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="rounded-full bg-accent/10 px-2 py-1 text-accent">
              Featured
            </span>
            {categoryLabel(event.category, event.categoryLabel)}
          </p>
          <h3 className="break-words font-display text-3xl uppercase leading-tight group-hover:text-primary md:text-4xl">
            {event.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {scheduleDateLabel(event)}
            {!scheduleHasMultipleDays(event) &&
              " · " + scheduleTimeLabel(event)}
          </p>
          <p className="flex items-start gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            {event.venue_name}, {event.city}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <EventStatusBadge event={event} now={now} />
            <EventAdmissionBadges event={event} />
          </div>
        </div>
      </Link>
      <FavoriteButton
        active={ids.has(event.id)}
        onClick={() => toggle(event.id)}
        label={event.title}
        className="absolute right-3 top-3 border border-border bg-card/95 shadow-md"
      />
    </li>
  );
}
