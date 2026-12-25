import Link from "next/link";
import { Logo } from "./Logo";
export function SiteFooter({ logoSrc }: { logoSrc: string }) {
  const cols = [
    {
      title: "Discover",
      links: [
        ["/events?when=weekend", "Events this weekend"],
        ["/events?cat=music", "Live music in Lafayette"],
        ["/events?cat=festivals", "Acadiana festivals"],
        ["/merch", "Merch"],
      ],
    },
    {
      title: "Organizers",
      links: [
        ["/organizers", "List your event"],
        ["/organizers", "Ticketing"],
        ["/organizers", "Organizer resources"],
        ["/partners", "Sponsorships"],
      ],
    },
    {
      title: "Company",
      links: [
        ["/about", "About"],
        ["/partners", "Community partners"],
        ["/contact", "Contact"],
        ["/contact", "Press"],
      ],
    },
  ] as const;
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo src={logoSrc} className="text-5xl" />
            <p className="mt-4 max-w-sm font-serif text-xl italic opacity-80">
              Good times start here.
            </p>
            <p className="mt-6 text-sm opacity-60">
              Lafayette, Louisiana · Serving all of Acadiana
              <br />
              <a href="mailto:contact@geaux337.com" className="hover:underline">
                contact@geaux337.com
              </a>
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                {c.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {c.links.map(([to, label]) => (
                  <li key={label}>
                    <Link href={to} className="opacity-75 hover:opacity-100">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-ink-foreground/10 pt-6 text-xs opacity-60 sm:flex-row sm:justify-between">
          <p>© 2026 Novaris Technologies</p>
          <p>© 2026 Geaux337. Made with pride in the 337.</p>
          <Link href="/contact" className="hover:underline">
            Questions? Get in touch <span aria-hidden>↗</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
