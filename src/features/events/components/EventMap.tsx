"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useNearbyEvents } from "../hooks/useNearbyEvents";
import type { EventRecord, MappedEventRecord } from "../events.types";
import { EventRow } from "./EventRow";
import { Button } from "@/components/ui/Button";
import { LocateFixed } from "lucide-react";
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="p-6">Loading map…</div>,
});
export function EventMap({ events }: { events: EventRecord[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const mapped = events.filter(
    (event): event is MappedEventRecord =>
      event.latitude !== null && event.longitude !== null,
  );
  const nearby = useNearbyEvents(mapped);
  const selected = nearby.events.find((event) => event.id === selectedId);
  return (
    <div className="mt-6">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          disabled={nearby.status === "loading"}
          onClick={() => {
            setSelectedId(null);
            if (nearby.position) nearby.clear();
            else nearby.locate();
          }}
        >
          <LocateFixed />
          {nearby.status === "loading"
            ? "Locating…"
            : nearby.position
              ? "Within 25 mi · Clear"
              : "Near me"}
        </Button>
        <span className="text-sm text-muted-foreground">
          {nearby.events.length} on map
          {events.length > mapped.length
            ? ` · ${events.length - mapped.length} without coordinates`
            : ""}
        </span>
        {nearby.status === "error" && (
          <span role="status">Location unavailable.</span>
        )}
      </div>
      <div className="h-[60vh] min-h-[320px] overflow-hidden rounded-2xl border border-border">
        <MapView
          events={nearby.events}
          position={nearby.position}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Powered by{" "}
        <a
          className="underline"
          href="https://www.geoapify.com/"
          target="_blank"
          rel="noreferrer"
        >
          Geoapify
        </a>{" "}
        ·{" "}
        <a
          className="underline"
          href="https://openmaptiles.org/"
          target="_blank"
          rel="noreferrer"
        >
          © OpenMapTiles
        </a>{" "}
        ·{" "}
        <a
          className="underline"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          © OpenStreetMap contributors
        </a>
      </p>
      {selected && (
        <ul className="mt-4">
          <EventRow event={selected} />
        </ul>
      )}
    </div>
  );
}
