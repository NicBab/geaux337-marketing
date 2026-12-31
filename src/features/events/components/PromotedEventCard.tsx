"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import {
  formatMonthDay,
  formatWeekday,
  scheduleDateLabel,
  scheduleListingLabel,
} from "@/lib/dates";
import { categoryLabel } from "../event-categories";
import type { EventRecord } from "../events.types";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { EventAdmissionBadges, EventStatusBadge } from "./EventBadges";
import FavoriteButton from "./FavoriteButton";

export function PromotedEventCard({
  event,
  active,
}: {
  event: EventRecord;
  active: boolean;
}) {
  const { now, ids, toggle } = useEventCatalog();
  const [month, day] = formatMonthDay(event.start_time).split(" ");
  const href = "/events/" + event.id;
  return (
    <li inert={!active} className="min-w-0 flex-[0_0_100%]">
      <div className="group grid h-full grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-2.5 rounded-xl border border-accent/60 bg-card p-3 sm:grid-cols-[52px_136px_minmax(0,1fr)_auto] sm:gap-4 sm:p-4 lg:grid-cols-[66px_192px_minmax(0,1fr)_100px_auto]">
        <div className="hidden text-center leading-none sm:block">
          <span className="block text-xs font-semibold uppercase tracking-widest text-primary">
            {formatWeekday(event.start_time).slice(0, 3)}
          </span>
          <span className="mt-1 block font-display text-3xl">{day}</span>
          <span className="block text-xs uppercase text-muted-foreground">
            {month}
          </span>
        </div>
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-20 overflow-hidden rounded-lg bg-muted sm:h-24 lg:h-28"
        >
          <MediaImage
            src={event.image_thumbnail_url ?? event.image_url}
            alt={event.title}
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] tracking-normal text-accent">
              Featured
            </span>
            <span>{categoryLabel(event.category, event.categoryLabel)}</span>
            <EventStatusBadge event={event} now={now} />
          </div>
          <h3 className="mt-1 font-display text-xl uppercase leading-tight break-words sm:text-2xl lg:text-3xl">
            <Link
              href={href}
              className="line-clamp-2 hover:text-primary"
              title={event.title}
            >
              {event.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-muted-foreground sm:hidden">
            {scheduleDateLabel(event)}
          </p>
          <p className="mt-1 flex min-w-0 items-start gap-1 text-xs text-muted-foreground sm:text-sm">
            <MapPin className="mt-0.5 size-3.5 shrink-0" />
            <span className="line-clamp-2">
              {event.venue_name}, {event.city} · {scheduleListingLabel(event)}
            </span>
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 lg:hidden">
            <EventAdmissionBadges event={event} />
          </div>
        </div>
        <div className="hidden flex-wrap items-center gap-1.5 lg:flex">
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
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-10"
          >
            <ArrowUpRight className="size-5" />
          </Link>
        </div>
      </div>
    </li>
  );
}
