import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { img } from "@/config/site-images";
import { merchItems } from "../merch-catalog";

export function MerchContent() {
  return (
    <>
      <PageHero
        eyebrow="Merchandise"
        title="Rep the 337."
        intro="Goods made for porch nights and festival days."
        image="/images/merch/geaux337BlackT.png"
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              The collection preview
            </p>
            <h2 className="mt-4 font-display text-5xl uppercase">
              Good times.
              <br />
              Good gear.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              A little local pride for your next festival day, porch night or
              road trip across Acadiana.
            </p>
            <p className="mt-5 text-sm font-semibold">
              Online shop opening soon.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-6 h-auto whitespace-normal py-3"
            >
              <a href="mailto:contact@geaux337.com?subject=Geaux337%20merchandise%20inquiry">
                Ask about the collection <ArrowUpRight />
              </a>
            </Button>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {merchItems.map((m, i) => (
              <li
                key={m.name}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-4 py-6"
              >
                <span className="font-serif text-lg italic text-primary">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase">{m.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.note}</p>
                </div>
                <span className="font-serif text-xl italic">{m.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          Preview collection and pricing. Availability and final product details
          will be confirmed when the shop opens.
        </p>
      </section>
      <JoinBand />
    </>
  );
}
