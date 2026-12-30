import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { heroImages } from "@/config/site-images";
export function PartnersContent() {
  return (
    <>
      <PageHero
        eyebrow="Local partnerships"
        title="Stronger together."
        intro="Businesses, artists, venues and nonprofits building the 337 with us."
        image={heroImages.partners}
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              Community, not just an audience
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase">
              Put local
              <br />
              in the spotlight.
            </h2>
          </div>
          <div>
            <p className="text-lg text-muted-foreground">
              Good things happen when the people who love Acadiana work
              together. Let&apos;s connect your business, talent or cause with
              the places and experiences that make the 337 special.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/contact">
                Start a conversation <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-16 grid gap-x-12 gap-y-10 border-t border-border pt-10 md:grid-cols-2">
          {[
            {
              title: "Local businesses",
              text: "Restaurants, shops, brewers and makers with a story worth sharing.",
            },
            {
              title: "Artists & performers",
              text: "The sound, art and creativity that give our region its unmistakable character.",
            },
            {
              title: "Venues & festivals",
              text: "The stages, gathering places and weekends that bring us together.",
            },
            {
              title: "Community organizations",
              text: "Nonprofits and neighborhood groups making good things happen close to home.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-3xl uppercase">{item.title}</h3>
              <p className="mt-3 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.2fr]">
          <h2 className="font-display text-4xl uppercase">
            Let&apos;s make
            <br />
            something happen.
          </h2>
          <div>
            <p className="text-lg text-muted-foreground">
              Tell us who you are, what you&apos;re working on and how
              you&apos;d like to be involved. Community spotlights, event
              collaborations and sponsorship conversations start here.
            </p>
            <Button
              asChild
              variant="link"
              className="mt-5 h-auto whitespace-normal px-0"
            >
              <a href="mailto:contact@geaux337.com?subject=Geaux337%20partnership">
                contact@geaux337.com <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>
      <JoinBand />
    </>
  );
}
