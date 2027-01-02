import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { heroImages } from "@/config/site-images";
export function AboutContent() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Made in the 337."
        intro="We exist to get Acadiana out of the house and into the good stuff."
        image={heroImages.about}
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              Our corner of Louisiana
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase">
              Local isn&apos;t a filter.
              <br />
              It&apos;s the whole point.
            </h2>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p className="font-serif text-2xl italic text-foreground">
              {/* The best things in Acadiana aren&apos;t always the easiest to
              find. */}
              Welcome to Geaux337 — Acadiana’s new local event discovery
              platform
            </p>
            <p>
              Built to connect our community with everything happening around
              us. From live music and festivals to local markets, nightlife,
              community gatherings, and family-friendly activities, Geaux337
              will make discovering what’s happening across Acadiana easier than
              ever — all in one place. Follow our page, invite your friends, and stay tuned
              for our official launch announcement! Discover more.
              Experience more. Geaux Local.
            </p>

            <p>
              Our mission is to bring our community closer together while
              supporting local businesses, musicians, venues, and event
              organizers.
            </p>
            <p>
              For the locals who know every back road and the visitors here for
              their first festival weekend: there&apos;s always something worth
              getting out for.
            </p>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
          {[
            {
              title: "Rooted here",
              text: "Lafayette, Breaux Bridge, Broussard and the communities that give Acadiana its rhythm.",
            },
            {
              title: "Every kind of plan",
              text: "Live music and late nights. Family days and bayou mornings. The big festivals and the little discoveries.",
            },
            {
              title: "More local love",
              text: "A spotlight on independent venues, makers, artists and the people bringing us together.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-3xl uppercase">{item.title}</h3>
              <p className="mt-4 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <Button asChild size="lg" className="mt-12">
          <Link href="/events">
            Find your next adventure <ArrowUpRight />
          </Link>
        </Button>
      </section>
      <JoinBand />
    </>
  );
}
