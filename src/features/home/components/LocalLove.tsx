import { Eyebrow } from "@/components/ui/Eyebrow";
import { MarketingImage } from "@/components/ui/MarketingImage";
import { img } from "@/config/site-images";
import { TextLink } from "@/components/ui/TextLink";

export function LocalLove() {
  return (
    <section className="grid bg-muted lg:grid-cols-2">
      <MarketingImage
        src={img.market}
        alt="Local artisan selling handmade goods at an Acadiana craft market"
        loading="lazy"
        className="h-full min-h-[420px] w-full rounded-xl object-cover"
      />
      <div className="flex flex-col justify-center px-5 py-20 lg:px-16">
        <Eyebrow className="text-primary">Built on local love</Eyebrow>
        <h2 className="mt-3 font-display text-5xl uppercase md:text-6xl">
          Every dollar, every dance, stays in the 337.
        </h2>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground">
          We spotlight the dance halls, brewers, chefs, artists and nonprofits
          that make Acadiana unlike anywhere else.
        </p>

        <div className="mt-8">
          <TextLink to="/partners">Become a community partner</TextLink>
        </div>
      </div>
    </section>
  );
}
