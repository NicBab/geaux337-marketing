import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicEvent } from "@/features/events/api/event-catalog";
import { EventDetail } from "@/features/events/components/EventDetail";
import { JoinBand } from "@/features/auth/components/JoinBand";
const load = cache(getPublicEvent);
type Props = { params: Promise<{ eventId: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await load((await params).eventId);
  return result.status === "available"
    ? {
        title: result.event.title,
        description: result.event.description.slice(0, 160),
      }
    : { title: "Event unavailable", robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const result = await load((await params).eventId);
  if (result.status === "not-found") notFound();
  if (result.status === "unavailable")
    return (
      <section className="mx-auto min-h-[65vh] max-w-7xl px-5 pt-32">
        <h1 className="font-display text-5xl uppercase">
          Event temporarily unavailable.
        </h1>
        <Link
          href="/events"
          className="mt-5 inline-block text-primary underline"
        >
          Explore events
        </Link>
      </section>
    );
  return (
    <>
      <EventDetail event={result.event} />
      <JoinBand />
    </>
  );
}
