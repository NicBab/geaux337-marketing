"use client";
import { EventAdmissionBadges, EventStatusBadge } from "./EventBadges";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  formatTime,
  scheduleDateLabel,
  formatMonthDay,
  formatWeekday,
  eventPhase,
} from "@/lib/dates";
import { categoryLabel } from "../event-categories";
import type { EventRecord } from "../events.types";
import { MediaImage } from "@/components/ui/MediaImage";
import FavoriteButton from "./FavoriteButton";
import { useEventCatalog } from "../hooks/useEventCatalog";

export function EventRow({
  event,
  promoted = false,
}: {
  event: EventRecord;
  promoted?: boolean;
}) {
  const { now, ids, toggle } = useEventCatalog();
  const phase = eventPhase(event, now);
  if (phase === "archived") return null;
  const [month, day] = formatMonthDay(event.start_time).split(" ");
  const href = "/events/" + event.id;
  return (
    <li
      className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-5 md:gap-5 ${promoted ? "mb-4 rounded-2xl border border-accent/70 bg-card p-5 md:grid-cols-[90px_240px_minmax(0,1fr)_100px_auto]" : "md:grid-cols-[75px_140px_minmax(0,1fr)_100px_auto]"}`}
    >
      <div className="text-center leading-none">
        <span className="block text-xs font-semibold tracking-widest text-primary uppercase">
          {formatWeekday(event.start_time).slice(0, 3)}
        </span>
        <span className="mt-1 block font-display text-3xl">{day}</span>
        <span className="block text-xs text-muted-foreground uppercase">
          {month}
        </span>
      </div>
      <div
        className={`hidden overflow-hidden rounded-xl md:block ${promoted ? "h-36" : "h-20"}`}
      >
        <MediaImage
          src={event.image_thumbnail_url ?? event.image_url}
          alt={event.title}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
          {categoryLabel(event.category, event.categoryLabel)}
          {promoted ? " · Featured" : ""}
          <EventStatusBadge event={event} now={now} />
        </p>
        <h3
          className={`font-display leading-tight uppercase break-words ${promoted ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}
        >
          <Link href={href} className="hover:text-primary">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1 flex items-start gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" />
          {event.venue_name}, {event.city} ·{" "}
          {event.schedule && event.schedule.length > 1
            ? scheduleDateLabel(event)
            : formatTime(event.start_time)}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 md:hidden">
          <EventAdmissionBadges event={event} />
        </div>
      </div>
      <div className="hidden flex-wrap items-center gap-1.5 md:flex">
        <EventAdmissionBadges event={event} />
      </div>
      <div className="flex flex-col items-center gap-2 sm:flex-row">
        <FavoriteButton
          active={ids.has(event.id)}
          onClick={() => toggle(event.id)}
          label={event.title}
          className="border border-border"
        />
        <Link
          href={href}
          aria-label={`View ${event.title}`}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <ArrowUpRight className="size-5" />
        </Link>
      </div>
    </li>
  );
}
