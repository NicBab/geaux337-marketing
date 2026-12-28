import { Eyebrow } from "@/components/ui/Eyebrow";
import { MarketingImage } from "@/components/ui/MarketingImage";
import { img } from "@/config/site-images";
import { TextLink } from "@/components/ui/TextLink";
import { merchItems } from "@/features/merch/merch-catalog";
import { geaux337ApparelV1 } from "../../../../public/images/merch/geaux337ApparelV1.png";

export function MerchPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow className="text-primary">
            The Geaux337 shop · Coming soon
          </Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase md:text-7xl">
            Rep the 337.
          </h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {merchItems.map((m) => (
              <li
                key={m.name}
                className="grid grid-cols-[minmax(0,1fr)_auto] py-4"
              >
                <span className="min-w-0">
                  <span className="block font-semibold">{m.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {m.note}
                  </span>
                </span>
                <span className="font-serif text-xl italic">{m.price}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <TextLink to="/merch">Preview the collection</TextLink>
          </div>
        </div>
        <MarketingImage
          src="/images/merch/geaux337ApparelV1.png"
          alt="Geaux337 charcoal tee with amber 337 print, trucker cap and enamel mug"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </div>
    </section>
  );
}
