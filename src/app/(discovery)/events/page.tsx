import { PageHero } from "@/components/ui/PageHero";
import { EventsDiscovery } from "@/features/events/components/EventsDiscovery";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { heroImages } from "@/config/site-images";
export const metadata = {
  title: "Explore Events in Lafayette & Acadiana",
  description:
    "Find live music, festivals, food and things to do across Acadiana.",
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Explore events"
        title={
          <>
            Find your next
            <br />
            adventure.
          </>
        }
        intro="Live music, markets, festival days and nights out — find your kind of good time across the 337."
        image={heroImages.events}
      />
      <EventsDiscovery />
      <JoinBand title="Never miss a show again." />
    </>
  );
}
