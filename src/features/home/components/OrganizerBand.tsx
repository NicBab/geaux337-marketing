import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function OrganizerBand() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Eyebrow className="text-accent">For organizers & venues</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase md:text-7xl">
            Throwing something? Fill the room.
          </h2>
          <p className="mt-6 max-w-lg text-lg opacity-85">
            List your event and reach the people across Acadiana actually
            looking for plans this weekend. Link your existing ticket provider.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/organizers"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground"
            >
              List your event <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
        <ul className="space-y-0 self-end">
          {[
            "Free event listings",
            "External ticket links",
            "Featured placement",
            "Event engagement insights",
          ].map((t, i) => (
            <li
              key={t}
              className="flex items-baseline gap-5 border-b border-primary-foreground/20 py-5"
            >
              <span className="font-serif text-lg italic text-accent">
                0{i + 1}
              </span>
              <span className="font-display text-2xl uppercase">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
