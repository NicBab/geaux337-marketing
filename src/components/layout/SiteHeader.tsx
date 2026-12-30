"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { HeaderAccount } from "@/features/auth/components/HeaderAccount";
import { Button } from "@/components/ui/Button";
import { MerchCartLink } from "@/features/merch/components/MerchCartLink";
const nav = [
  { to: "/events", label: "Explore Events" },
  { to: "/organizers", label: "Organizers" },
  { to: "/partners", label: "Partnerships" },
  { to: "/merch", label: "Merch" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
export function SiteHeader({ logoSrc }: { logoSrc: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/85 text-ink-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Geaux337 home"
        >
          <Logo src={logoSrc} />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-5 text-sm font-medium xl:flex"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              aria-current={
                pathname === n.to || pathname.startsWith(n.to + "/")
                  ? "page"
                  : undefined
              }
              className="opacity-80 transition hover:opacity-100 aria-[current=page]:text-accent aria-[current=page]:opacity-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <MerchCartLink onClick={() => setOpen(false)} />
          <HeaderAccount />
        </div>
        <div className="flex items-center gap-1 xl:hidden">
          <MerchCartLink onClick={() => setOpen(false)} />
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-foreground/10 px-5 pb-6 xl:hidden"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl uppercase"
            >
              {n.label}
            </Link>
          ))}
          <div
            className="mt-4 flex flex-wrap gap-3"
            onClick={() => setOpen(false)}
          >
            <HeaderAccount />
          </div>
        </nav>
      )}
    </header>
  );
}
