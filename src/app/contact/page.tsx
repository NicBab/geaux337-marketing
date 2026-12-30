import { PageHero } from "@/components/ui/PageHero";
import { ContactContent } from "@/features/contact/components/ContactContent";
import { JoinBand } from "@/features/auth/components/JoinBand";
import { heroImages } from "@/config/site-images";
export const metadata = {
  title: "Contact Geaux337",
  description:
    "Get in touch for partnerships, press, organizer help or general questions.",
};
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Holler at us."
        intro="Questions, partnerships, press or just a good event tip."
        image={heroImages.contact}
      />
      <ContactContent />
      <JoinBand />
    </>
  );
}
