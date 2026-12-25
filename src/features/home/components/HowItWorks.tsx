"use client";
import { ArrowRight, CalendarHeart, Heart, Map, Ticket } from "lucide-react";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { PhonePreview } from "./PhonePreview";
const steps = [
  {
    icon: CalendarHeart,
    title: "Discover",
    text: "Every show, market, boil and festival across the 337 — filtered by vibe, date and distance.",
    screen: "discover",
  },
  {
    icon: Map,
    title: "Map it",
    text: "See what's happening around you tonight, from downtown Lafayette to Breaux Bridge.",
    screen: "map",
  },
  {
    icon: Heart,
    title: "Save it",
    text: "Heart the good stuff. Build your weekend. Find them again on any device.",
    screen: "saved",
  },
  {
    icon: Ticket,
    title: "Go",
    text: "Follow the organizer’s ticket link and make your plans.",
    screen: "ticket",
  },
] as const;

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const active = steps[step] ?? steps[0];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow className="text-primary">How it works</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase md:text-7xl">
            Plan the whole weekend from your pocket.
          </h2>
          <ol className="mt-10 space-y-1">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Button
                  variant="ghost"
                  onClick={() => setStep(i)}
                  aria-pressed={step === i}
                  className={`grid h-auto w-full whitespace-normal rounded-full grid-cols-[auto_minmax(0,1fr)] gap-5 border-2 px-5 py-4 text-left transition ${step === i ? "border-primary" : "border-border opacity-60 hover:opacity-100"}`}
                >
                  <s.icon className="mt-1 size-6 text-primary" />
                  <span>
                    <span className="block font-display text-3xl uppercase">
                      0{i + 1} — {s.title}
                    </span>
                    <span className="mt-1 block text-muted-foreground">
                      {s.text}
                    </span>
                  </span>
                </Button>
              </li>
            ))}
          </ol>
          <a
            href="/register"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Create your free account <ArrowRight className="size-5" />
          </a>
        </div>
        <div className="relative">
          <PhonePreview screen={active.screen} />
        </div>
      </div>
    </section>
  );
}
