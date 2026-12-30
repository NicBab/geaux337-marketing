import { PageHero } from "@/components/ui/PageHero";
import { collectionImage } from "../merch-catalog";
import { MerchShop } from "./MerchShop";

export function MerchContent() {
  return (
    <>
      <PageHero
        eyebrow="Merchandise"
        title="Rep the 337."
        intro="Local gear for festival days, porch nights and everywhere in between."
        image={collectionImage}
      />
      <section className="mx-auto max-w-7xl px-5 py-24">
        <p className="mb-8 text-sm text-muted-foreground">
          Collection preview · Prices and options are preliminary. Checkout
          opens soon.
        </p>
        <MerchShop />
      </section>
    </>
  );
}
