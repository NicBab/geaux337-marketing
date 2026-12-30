import { MyClaimsPage } from "@/features/event-claims/components/MyClaimsPage";
export const metadata = { title: "My event claims", robots: { index: false } };
export default function Page() {
  return (
    <section className="mx-auto min-h-[60vh] max-w-2xl px-5 pt-28 pb-12">
      <MyClaimsPage />
    </section>
  );
}
