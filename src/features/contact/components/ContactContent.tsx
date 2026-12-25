import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "./ContactForm";
export function ContactContent() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2">
      <div>
        <p className="text-xs font-semibold uppercase text-primary">
          We&apos;re all ears
        </p>
        <h2 className="mt-4 font-display text-5xl uppercase">
          Let&apos;s talk
          <br />
          good times.
        </h2>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground">
          Have an event tip, a partnership idea or a question about Geaux337?
          We&apos;d love to hear from you.
        </p>
        <a
          href="mailto:contact@geaux337.com"
          className="mt-8 inline-flex max-w-full items-center gap-3 break-all text-lg font-semibold text-primary"
        >
          <Mail className="size-5 shrink-0" />
          contact@geaux337.com
        </a>
        <p className="mt-5 flex items-start gap-3 text-muted-foreground">
          <MapPin className="size-5 shrink-0" />
          Lafayette, Louisiana · Serving all of Acadiana
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
