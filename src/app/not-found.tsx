import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 pt-36 pb-20">
      <h1 className="font-display text-5xl uppercase">
        This page isn’t available.
      </h1>
      <p className="mt-5 text-muted-foreground">
        The event or page may have been removed.
      </p>
      <Link
        href="/events"
        className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
      >
        Explore events
      </Link>
    </section>
  );
}
