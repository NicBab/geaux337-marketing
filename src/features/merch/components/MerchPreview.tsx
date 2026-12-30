import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MarketingImage } from "@/components/ui/MarketingImage";
import { collectionImage } from "../merch-catalog";

export function MerchPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-5xl uppercase md:text-7xl">
            Rep the 337.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A preview of our local collection.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/merch">
            Shop all merchandise <ArrowRight />
          </Link>
        </Button>
      </div>
      <Link
        href="/merch"
        className="mt-10 block overflow-hidden rounded-xl border border-border"
      >
        <MarketingImage
          src={collectionImage}
          alt="Geaux337 apparel collection: three shirt designs and two hats"
          className="h-auto w-full"
          loading="lazy"
        />
      </Link>
    </section>
  );
}
