"use client";
import Link from "next/link";
import { format } from "date-fns";
import { CalendarDays, ChevronDown, Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calendar";
import { Input } from "@/components/ui/Input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { CATEGORIES } from "../event-categories";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useDiscoveryFilters, datePresets } from "../hooks/useDiscoveryFilters";
import { EventResults } from "./EventResults";
import { EventMap } from "./EventMap";
export function EventsDiscovery({ mapMode = false }: { mapMode?: boolean }) {
  const { events, now, unavailable } = useEventCatalog();
  const filters = useDiscoveryFilters(events, now);
  const { category: cat, query: q, period: when, selectedDate, list } = filters;
  const [calendarOpen, setCalendarOpen] = useState(false);
  return (
    <>
      <section className="event-discovery bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
          <div role="search" className="relative">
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
              className="h-14 rounded-full border-border bg-card pr-12 pl-13 text-base shadow-sm placeholder:text-muted-foreground focus-visible:ring-2 [&::-webkit-search-cancel-button]:hidden"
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

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  aria-label="Choose event date"
                  aria-expanded={calendarOpen}
                  className="h-14 rounded-full border-border bg-card px-6 text-lg font-semibold shadow-none hover:bg-muted hover:text-foreground"
                >
                  <CalendarDays className="mr-1 size-6 text-accent" />
                  {selectedDate
                    ? format(selectedDate, "EEE, MMM d")
                    : "Choose a date"}
                  <ChevronDown className="ml-2 size-5 text-muted-foreground" />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="event-discovery w-auto rounded-3xl border-border bg-popover p-2 text-popover-foreground shadow-2xl"
                align="start"
                sideOffset={12}
              >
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
                {selectedDate && (
                  <div className="border-t border-border p-2">
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => {
                        filters.chooseDate();
                        setCalendarOpen(false);
                      }}
                    >
                      Any date
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>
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
            className="mt-7 flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter by category"
          >
            {[{ id: "all" as const, label: "All" }, ...CATEGORIES].map(
              (category) => (
                <Button
                  variant="ghost"
                  key={category.id}
                  aria-pressed={cat === category.id}
                  onClick={() => filters.setCategory(category.id)}
                  className={`h-auto shrink-0 rounded-full border-2 px-5 py-3 text-lg font-medium shadow-none hover:bg-transparent ${cat === category.id ? "border-primary text-primary hover:text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`}
                >
                  {category.label}
                </Button>
              ),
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
