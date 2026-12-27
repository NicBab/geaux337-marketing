import { EventsDiscovery } from "@/features/events/components/EventsDiscovery";
export const metadata = { title: "Event map" };
export default function Page() {
  return (
    <div className="bg-background pt-20 text-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-8">
        <h1 className="font-display text-5xl uppercase">Explore the map.</h1>
      </div>
      <EventsDiscovery mapMode />
    </div>
  );
}
