"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { merchCategories, merchItems } from "../merch-catalog";
import { MerchProductCard } from "./MerchProductCard";

export function MerchShop() {
  const [category, setCategory] =
    useState<(typeof merchCategories)[number]>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const products = merchItems.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [
        p.name,
        p.note,
        p.category,
        ...p.variants.map((variant) => variant.label),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "low") products.sort((a, b) => a.priceCents - b.priceCents);
  if (sort === "high") products.sort((a, b) => b.priceCents - a.priceCents);
  if (sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <section aria-label="Shop collection" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" aria-label="Product categories">
          {merchCategories.map((entry) => (
            <button
              key={entry}
              type="button"
              aria-pressed={entry === category}
              onClick={() => setCategory(entry)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${entry === category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
            >
              {entry}
            </button>
          ))}
        </div>
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-3 py-2 sm:max-w-xs">
          <Search
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <input
            className="w-full min-w-0 bg-transparent text-sm outline-none"
            type="search"
            aria-label="Search merchandise"
            placeholder="Search merchandise"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Sort by
          <select
            className="rounded-full border border-border bg-card px-3 py-2 text-foreground"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="name">Name: A–Z</option>
          </select>
        </label>
      </div>
      {products.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <MerchProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border p-8 text-center text-muted-foreground">
          No matching products.{" "}
          <button
            type="button"
            className="font-semibold text-primary underline"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
