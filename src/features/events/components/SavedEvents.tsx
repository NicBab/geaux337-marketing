"use client";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EventRow } from "./EventRow";
import { useEventCatalog } from "../hooks/useEventCatalog";
export function SavedEvents() {
  const { saved } = useEventCatalog();
  if (saved.status === "loading")
    return <p role="status">Loading saved events…</p>;
  if (saved.status === "unconfigured")
    return <p>Sign-in is currently unavailable.</p>;
  if (saved.status === "guest")
    return (
      <>
        <p>Sign in to find your saved events on every device.</p>
        <Link
          href="/login"
          className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-primary-foreground"
        >
          Log in
        </Link>
      </>
    );
  if (saved.status === "error")
    return (
      <>
        <p role="status">Unable to load saved events.</p>
        <Button onClick={saved.retry} className="mt-4">
          Try again
        </Button>
      </>
    );
  return saved.events.length ? (
    <ul className="border-t border-border">
      {saved.events.map((event) => (
        <EventRow key={event.id} event={event} />
      ))}
    </ul>
  ) : (
    <p>
      Nothing saved yet.{" "}
      <Link href="/events" className="font-semibold text-primary underline">
        Explore events
      </Link>{" "}
      and save your favorites.
    </p>
  );
}
