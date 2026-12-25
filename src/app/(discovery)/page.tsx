import { img } from "@/config/site-images";
import { HomeHero } from "@/features/home/components/HomeHero";
import { Marquee } from "@/features/home/components/Marquee";
import { WeekendEvents } from "@/features/events/components/WeekendEvents";
import { CategoryMosaic } from "@/features/events/components/CategoryMosaic";
import { HowItWorks } from "@/features/home/components/HowItWorks";
import { LocalLove } from "@/features/home/components/LocalLove";
import { OrganizerBand } from "@/features/home/components/OrganizerBand";
import { MerchPreview } from "@/features/merch/components/MerchPreview";
import { JoinBand } from "@/features/auth/components/JoinBand";
export default function Page() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <WeekendEvents />
      <CategoryMosaic images={img} />
      <HowItWorks />
      <LocalLove />
      <OrganizerBand />
      <MerchPreview />
      <JoinBand title="Good times start here." />
    </>
  );
}
