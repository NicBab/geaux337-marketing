"use client";
import { useSearchParams } from "next/navigation";
import { format, isValid, parseISO } from "date-fns";
import { eventPhase, rangeForDate, rangeForQuick } from "@/lib/dates";
import { CATEGORIES } from "../event-categories";
import type { CategoryFilter, EventRecord } from "../events.types";
export const datePresets = [
  { id: "today", label: "Today" },
  { id: "tonight", label: "Tonight" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "weekend", label: "This Weekend" },
] as const;
export type DatePreset = (typeof datePresets)[number]["id"];
export function filterDiscovery(
  events: EventRecord[],
  category: CategoryFilter,
  query: string,
  date: Date | undefined,
  period: string,
  now: number,
  city = "",
) {
  const range = date
    ? rangeForDate(date)
    : datePresets.some((p) => p.id === period)
      ? rangeForQuick(period, new Date(now))
      : undefined;
  const term = query.trim().toLowerCase();
  return events.filter((event) => {
    const phase = eventPhase(event, now);
    if (phase === "archived") return false;
    const start = Date.parse(event.start_time);
    const end = Date.parse(event.end_time ?? event.start_time);
    const inRange =
      !range ||
      (start < range.end.getTime() &&
        (start >= range.start.getTime() || end > range.start.getTime()));
    const grace =
      period === "today" &&
      phase === "passed" &&
      range &&
      start < range.start.getTime();
    return (
      (inRange || grace) &&
      (category === "all" || event.category === category) &&
      (!city || event.city === city) &&
      (!term ||
        [
          event.title,
          event.venue_name,
          event.city,
          event.organizer ?? "",
          event.description,
          event.category,
        ].some((value) => value.toLowerCase().includes(term)))
    );
  });
}
export function useDiscoveryFilters(events: EventRecord[], now: number) {
  const params = useSearchParams();
  const rawCategory = params.get("cat")?.toLowerCase();
  const category: CategoryFilter =
    CATEGORIES.find((c) => c.id === rawCategory)?.id ?? "all";
  const query = params.get("q") ?? "";
  const city = params.get("city") ?? "";
  const period = params.get("when") ?? "";
  const rawDate = params.get("date");
  const parsed =
    rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? parseISO(rawDate)
      : undefined;
  const selectedDate = parsed && isValid(parsed) ? parsed : undefined;
  function update(values: Record<string, string | undefined>) {
    const next = new URLSearchParams(window.location.search);
    Object.entries(values).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key),
    );
    const suffix = next.toString();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (suffix ? "?" + suffix : ""),
    );
  }
  return {
    category,
    filterQuery: params.toString(),
    query,
    city,
    period,
    selectedDate,
    list: filterDiscovery(
      events,
      category,
      query,
      selectedDate,
      period,
      now,
      city,
    ),
    cities: [...new Set(events.map((e) => e.city))].sort(),
    setQuery: (q: string) => update({ q }),
    setCity: (city: string) => update({ city }),
    setCategory: (cat: CategoryFilter) =>
      update({ cat: cat === "all" ? undefined : cat }),
    chooseDate: (value?: Date) =>
      update({
        date: value ? format(value, "yyyy-MM-dd") : undefined,
        when: undefined,
      }),
    choosePreset: (value: DatePreset) =>
      update({ date: undefined, when: period === value ? undefined : value }),
  };
}
