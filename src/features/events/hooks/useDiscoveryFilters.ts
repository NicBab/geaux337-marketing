"use client";
import { useSearchParams } from "next/navigation";
import { format, isValid, parseISO } from "date-fns";
import {
  eventPhase,
  rangeForDate,
  rangeForQuick,
  scheduleOverlaps,
} from "@/lib/dates";
import type {
  CategoryFilter,
  CategoryOption,
  EventRecord,
} from "../events.types";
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
  endDate?: Date,
) {
  const range = date
    ? rangeForDate(date, endDate ?? date)
    : datePresets.some((p) => p.id === period)
      ? rangeForQuick(period, new Date(now))
      : rangeForQuick("all", new Date(now));
  const term = query.trim().toLowerCase();
  const browseAllDates =
    (category !== "all" || term.length > 0) &&
    !date &&
    !datePresets.some((p) => p.id === period);
  return events.filter((event) => {
    const phase = eventPhase(event, now);
    if (phase === "archived") return false;
    const start = Date.parse(event.start_time);
    const inRange = scheduleOverlaps(event, range);
    const grace =
      !date &&
      (period === "today" || !datePresets.some((p) => p.id === period)) &&
      phase === "passed" &&
      start < range.start.getTime();
    return (
      (browseAllDates || inRange || grace) &&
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
export function useDiscoveryFilters(
  events: EventRecord[],
  now: number,
  categories: CategoryOption[],
) {
  const params = useSearchParams();
  const rawCategory = params.get("cat")?.toLowerCase();
  const category: CategoryFilter =
    categories.find((c) => c.id === rawCategory)?.id ?? "all";
  const query = params.get("q") ?? "";
  const city = params.get("city") ?? "";
  const rawPeriod = params.get("when") ?? "";
  const period = datePresets.some((p) => p.id === rawPeriod) ? rawPeriod : "";
  const rawDate = params.get("date");
  const parsed =
    rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? parseISO(rawDate)
      : undefined;
  const selectedDate = parsed && isValid(parsed) ? parsed : undefined;
  const rawEnd = params.get("to");
  const parsedEnd =
    rawEnd && /^\d{4}-\d{2}-\d{2}$/.test(rawEnd) ? parseISO(rawEnd) : undefined;
  const selectedEndDate =
    selectedDate && parsedEnd && isValid(parsedEnd) && parsedEnd >= selectedDate
      ? parsedEnd
      : undefined;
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
    selectedEndDate,
    list: filterDiscovery(
      events,
      category,
      query,
      selectedDate,
      period,
      now,
      city,
      selectedEndDate,
    ),
    cities: [...new Set(events.map((e) => e.city))].sort(),
    setQuery: (q: string) => update({ q }),
    setCity: (city: string) => update({ city }),
    setCategory: (cat: CategoryFilter) =>
      update({ cat: cat === "all" ? undefined : cat }),
    chooseDate: (value?: Date, end?: Date) =>
      update({
        date: value ? format(value, "yyyy-MM-dd") : undefined,
        to: end ? format(end, "yyyy-MM-dd") : undefined,
        when: undefined,
      }),
    choosePreset: (value: DatePreset) =>
      update({
        date: undefined,
        to: undefined,
        when: period === value ? undefined : value,
      }),
  };
}
