import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { heroImages } from "@/config/site-images";
export function OrganizerMarketing() {
  return (
    <>
      <PageHero
        eyebrow="Event organizers"
        title="Fill the room."
        intro="For the venues, promoters and community builders behind Acadiana’s good times."
        image={heroImages.organizers}
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              For the people making it happen
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase">
              Your event.
              <br />
              Their next great night.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              From a neighborhood pop-up to a packed festival weekend, bring
              your plans to the people looking for something to do in Acadiana.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-auto rounded-full whitespace-normal py-3"
            >
              <a href="/organizer">
                Become an organizer <ArrowUpRight />
              </a>
            </Button>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {[
              {
                title: "Get discovered",
                text: "Put your venue, date and event story in one place.",
              },
              {
                title: "Bring the right crowd",
                text: "Connect with people exploring music, food, family activities and more.",
              },
              {
                title: "Keep plans together",
                text: "Give guests a destination for event information and ticket details in the app.",
              },
            ].map((item, i) => (
              <li key={item.title} className="flex gap-5 py-6">
                <span className="font-serif text-xl italic text-primary">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-3xl uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <h2 className="font-display text-4xl uppercase">
            From idea to doors open.
          </h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              [
                "Start your account",
                "Join Geaux337 and introduce your venue, business or organization.",
              ],
              [
                "Share the details",
                "After admin approval, add your date, location, photo, description and admission information.",
              ],
              [
                "Get the word out",
                "Share your event with your community and welcome your next crowd.",
              ],
            ].map(([title, text], i) => (
              <li key={title}>
                <p className="text-xs font-semibold text-primary">
                  STEP 0{i + 1}
                </p>
                <h3 className="mt-3 font-display text-3xl uppercase">
                  {title}
                </h3>
                <p className="mt-3 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 border-t border-border pt-8">
            <p className="text-lg">Planning something bigger?</p>
            <Button asChild variant="link" className="mt-2 px-0">
              <Link href="/contact">
                Talk to us about your event <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <JoinBand />
    </>
  );
}
