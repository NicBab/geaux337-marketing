"use client";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  ChevronDown,
  List,
  Map,
  Search,
  X,
} from "lucide-react";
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
        <div className="mx-auto max-w-7xl px-5 py-5 md:py-7">
          <div className="grid grid-cols-2 items-center gap-2.5 sm:grid-cols-4 lg:grid-cols-[minmax(14rem,1fr)_minmax(9rem,auto)_minmax(9rem,auto)_minmax(8rem,auto)_auto]">
            <div
              role="search"
              className="relative col-span-2 min-w-0 sm:col-span-4 lg:col-span-1"
            >
              <label htmlFor="event-search" className="sr-only">
                Search events, venues, and more
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="event-search"
                type="search"
                value={q}
                onChange={(event) => filters.setQuery(event.target.value)}
                placeholder="Search events, venues, and more"
                autoComplete="off"
                className="h-10 rounded-full border-border bg-card pr-10 pl-9 text-sm shadow-none md:h-9 placeholder:text-muted-foreground focus-visible:ring-2 [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => filters.setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1.5 size-7 -translate-y-1/2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </Button>
              )}
            </div>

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
                  className="h-10 w-full min-w-0 justify-between gap-2 rounded-full border-border bg-card px-3 text-sm font-medium shadow-none hover:bg-muted hover:text-foreground md:h-9"
                >
                  <CalendarDays className="size-4 text-primary" />
                  <span className="min-w-0 truncate">
                    {selectedDate
                      ? dateButtonLabel("custom", range.start, range.end)
                      : when
                        ? dateButtonLabel(when, range.start)
                        : "Choose a date"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto max-h-[var(--radix-popover-content-available-height)] overflow-y-auto rounded-xl border-border bg-popover p-2 text-popover-foreground shadow-2xl"
                align="start"
                sideOffset={6}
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
                    Clear date
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            <div className="relative min-w-0">
              <select
                aria-label="Filter by category"
                value={cat}
                onChange={(e) => filters.setCategory(e.target.value)}
                className="h-10 w-full min-w-0 appearance-none truncate rounded-full border border-border bg-card pr-8 pl-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring md:h-9"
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
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
            <div className="relative min-w-0">
              <select
                aria-label="Filter by city"
                value={filters.city}
                onChange={(e) => filters.setCity(e.target.value)}
                className="h-10 w-full min-w-0 appearance-none truncate rounded-full border border-border bg-card pr-8 pl-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring md:h-9"
              >
                <option value="">All cities</option>
                {filters.cities.map((city) => (
                  <option key={city}>{city}</option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
            <Button
              asChild
              variant="outline"
              className="h-10 w-full rounded-full border-border bg-card px-3 text-sm font-medium text-primary shadow-none hover:bg-muted hover:text-primary md:h-9"
            >
              <Link
                href={
                  (mapMode ? "/events" : "/map") +
                  (filters.filterQuery ? "?" + filters.filterQuery : "")
                }
              >
                {mapMode ? (
                  <List aria-hidden="true" />
                ) : (
                  <Map aria-hidden="true" />
                )}
                {mapMode ? "View list" : "View map"}
              </Link>
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-3">
            <div
              className="flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-border bg-card p-0.5 sm:rounded-full"
              role="group"
              aria-label="Filter by day or time"
            >
              {datePresets.map((preset) => (
                <Button
                  key={preset.id}
                  variant="outline"
                  type="button"
                  aria-pressed={when === preset.id}
                  onClick={() => filters.choosePreset(preset.id)}
                  className={`h-8 shrink-0 rounded-full border-transparent px-2.5 text-xs font-medium shadow-none ${when === preset.id ? "bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary" : "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                >
                  {preset.label}
                </Button>
              ))}
            </div>

            <div
              className="flex min-w-0 flex-wrap items-center gap-2 px-1 py-1"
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
                          ? `0 0 0 2px ${colors.fill}, 0 3px 8px ${colors.fill}40`
                          : "none",
                      }}
                      className={`h-9 shrink-0 gap-0 rounded-full px-4 text-[13px] font-semibold transition-[background-color,color,scale,box-shadow] duration-200 ease-out motion-safe:active:scale-90 motion-reduce:transition-none ${active ? "motion-safe:scale-105" : ""}`}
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
          </div>
          {!unavailable && (
            <p
              className="mt-3 text-xs text-muted-foreground"
              aria-live="polite"
            >
              {list.length} {list.length === 1 ? "listing" : "listings"}
              {!when && !selectedDate
                ? cat !== "all" || q.trim()
                  ? " · All dates"
                  : " · Next 30 days"
                : ""}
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
