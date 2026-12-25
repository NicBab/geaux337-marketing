import { SavedEvents } from "@/features/events/components/SavedEvents";
export const metadata = { title: "Saved events" };
export default function Page() {
  return (
    <section className="mx-auto min-h-[65vh] max-w-7xl px-5 pt-32 pb-20">
      <h1 className="mb-8 font-display text-5xl uppercase">Saved plans.</h1>
      <SavedEvents />
    </section>
  );
}
