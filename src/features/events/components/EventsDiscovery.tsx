"use client";
import Link from "next/link";
import { CalendarDays, Check, ChevronDown, Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calendar";
import { Input } from "@/components/ui/Input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { DateRangeFields } from "./DateRangeFields";
import { dateButtonLabel, rangeForDate, rangeForQuick } from "@/lib/dates";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useDiscoveryFilters, datePresets } from "../hooks/useDiscoveryFilters";
import { EventResults } from "./EventResults";
import { EventMap } from "./EventMap";
import { categoryPillColor } from "../event-categories";
export function EventsDiscovery({ mapMode = false }: { mapMode?: boolean }) {
  const { events, categories, now, unavailable } = useEventCatalog();
  const filters = useDiscoveryFilters(events, now, categories);
  const {
    category: cat,
    query: q,
    period: when,
    selectedDate,
    selectedEndDate,
    list,
  } = filters;
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const range = selectedDate
    ? rangeForDate(selectedDate, selectedEndDate ?? selectedDate)
    : rangeForQuick(when, new Date(now));
  return (
    <>
      <section className="bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
          <div role="search" className="relative md:max-w-[92%]">
            <label htmlFor="event-search" className="sr-only">
              Search events, venues, and more
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              id="event-search"
              type="search"
              value={q}
              onChange={(event) => filters.setQuery(event.target.value)}
              placeholder="Search events, venues, and more"
              autoComplete="off"
              className="h-12 rounded-full border-border bg-card pr-12 pl-13 text-base shadow-sm placeholder:text-muted-foreground focus-visible:ring-2 [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => filters.setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 size-9 -translate-y-1/2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </Button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 items-center gap-3 sm:flex sm:flex-wrap">
            <Popover
              open={calendarOpen}
              onOpenChange={(value) => {
                setCalendarOpen(value);
                if (!value) setCustom(false);
              }}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  aria-label="Choose event date"
                  aria-expanded={calendarOpen}
                  className="h-14 min-w-0 w-full justify-between gap-1.5 rounded-full border-border bg-card px-3 text-sm font-semibold shadow-none hover:bg-muted hover:text-foreground sm:w-auto sm:gap-2 sm:px-6 sm:text-lg"
                >
                  <CalendarDays className="size-5 text-primary sm:mr-1 sm:size-6" />
                  <span className="min-w-0 truncate">
                    {selectedDate
                      ? dateButtonLabel("custom", range.start, range.end)
                      : when
                        ? dateButtonLabel(when, range.start)
                        : "Choose a date"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 text-muted-foreground sm:ml-2"
                  />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto max-h-[var(--radix-popover-content-available-height)] overflow-y-auto rounded-3xl border-border bg-popover p-2 text-popover-foreground shadow-2xl"
                align="start"
                sideOffset={12}
              >
                {custom ? (
                  <DateRangeFields
                    start={selectedDate}
                    end={selectedEndDate ?? selectedDate}
                    onApply={(start, end) => {
                      filters.chooseDate(start, end);
                      setCalendarOpen(false);
                      setCustom(false);
                    }}
                  />
                ) : (
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(value) => {
                      filters.chooseDate(value);
                      setCalendarOpen(false);
                    }}
                    initialFocus
                    className="event-calendar pointer-events-auto p-3 [--cell-size:2.5rem]"
                  />
                )}
                <div className="border-t border-border p-2 grid gap-1">
                  <Button variant="ghost" onClick={() => setCustom((v) => !v)}>
                    {custom ? "Choose a single date" : "Custom date range"}
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      filters.chooseDate();
                      setCustom(false);
                      setCalendarOpen(false);
                    }}
                  >
                    Clear date · Next 2 weeks
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            <div className="relative min-w-0">
              <select
                aria-label="Filter by category"
                value={cat}
                onChange={(e) => filters.setCategory(e.target.value)}
                className="h-14 w-full min-w-0 appearance-none truncate rounded-full border border-border bg-card pl-3 pr-10 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring sm:w-auto sm:min-w-48 sm:pl-6 sm:pr-12 sm:text-lg"
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground sm:right-6"
              />
            </div>
          </div>
          <div
            className="mt-4 flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter by day or time"
          >
            {datePresets.map((preset) => (
              <Button
                key={preset.id}
                variant="outline"
                aria-pressed={when === preset.id}
                onClick={() => filters.choosePreset(preset.id)}
                className={`h-14 shrink-0 rounded-full px-6 text-lg font-semibold shadow-none ${when === preset.id ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                {preset.label}
              </Button>
            ))}
          </div>

          <div
            className="mt-7 flex gap-3 overflow-x-auto px-1 pt-3 pb-3"
            role="group"
            aria-label="Filter by category"
          >
            {[{ id: "all" as const, label: "All" }, ...categories].map(
              (category) => {
                const colors = categoryPillColor(category.id);
                const active = cat === category.id;
                return (
                  <Button
                    type="button"
                    variant="ghost"
                    key={category.id}
                    aria-pressed={active}
                    onClick={() => filters.setCategory(category.id)}
                    style={{
                      backgroundColor: active ? colors.selected : colors.fill,
                      color: active ? "#ffffff" : "#000000",
                      boxShadow: active
                        ? `0 0 0 2px ${colors.fill}, 0 3px 10px ${colors.fill}66`
                        : "none",
                    }}
                    className={`h-14 shrink-0 gap-0 rounded-full px-6 text-lg font-semibold transition-[background-color,color,scale,translate,box-shadow] duration-200 ease-out motion-safe:active:scale-90 motion-reduce:transition-none ${active ? "motion-safe:-translate-y-0.5 motion-safe:scale-105" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex shrink-0 items-center overflow-hidden transition-[width,margin,opacity] duration-200 motion-reduce:transition-none ${active ? "mr-2 w-4 opacity-100" : "w-0 opacity-0"}`}
                    >
                      <Check className="size-4 shrink-0" strokeWidth={3} />
                    </span>
                    {category.label}
                  </Button>
                );
              },
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-2 text-sm">
              City{" "}
              <select
                value={filters.city}
                onChange={(e) => filters.setCity(e.target.value)}
                className="rounded-full border border-border bg-card px-4 py-2"
              >
                <option value="">All cities</option>
                {filters.cities.map((city) => (
                  <option key={city}>{city}</option>
                ))}
              </select>
            </label>
            <Link
              href={
                (mapMode ? "/events" : "/map") +
                (filters.filterQuery ? "?" + filters.filterQuery : "")
              }
              className="rounded-full border border-border px-5 py-3 font-semibold text-primary"
            >
              {mapMode ? "View list" : "View map"}
            </Link>
          </div>
          {!unavailable && (
            <p
              className="mt-8 text-sm text-muted-foreground"
              aria-live="polite"
            >
              {list.length} {list.length === 1 ? "listing" : "listings"}
              {!when && !selectedDate ? " · Next 2 weeks" : ""}
            </p>
          )}
          {mapMode && !unavailable ? (
            <EventMap events={list} />
          ) : (
            <EventResults events={list} category={cat} />
          )}
        </div>
      </section>
    </>
  );
}
