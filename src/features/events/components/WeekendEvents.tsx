"use client";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/TextLink";
import { EventResults } from "./EventResults";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { filterDiscovery } from "../hooks/useDiscoveryFilters";
export function WeekendEvents() {
  const { events, now } = useEventCatalog();
  const weekend = filterDiscovery(events, "all", "", undefined, "weekend", now);
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow className="text-primary">Happening this weekend</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase md:text-7xl">
            What&apos;s good
            <br />
            in Acadiana
          </h2>
        </div>
        <TextLink to="/events">See all events</TextLink>
      </div>
      <div className="mt-10">
        <EventResults
          events={weekend}
          limit={5}
          emptyMessage="No events listed for this weekend yet. Browse all upcoming events."
        />
      </div>
    </section>
  );
}
