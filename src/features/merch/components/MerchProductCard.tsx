import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatMerchPrice } from "../merch-catalog";
import type { MerchProduct } from "../merch.types";
import { MerchProductImage } from "./MerchProductImage";

export function MerchProductCard({ product }: { product: MerchProduct }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      <Link
        href={`/merch/${product.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
      >
        <MerchProductImage image={product.images[0]} />
        <div className="space-y-2 p-3 sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-1">
            <h3 className="text-sm font-semibold group-hover:text-primary sm:text-base">
              {product.name}
            </h3>
            <span className="text-sm font-semibold tabular-nums">
              {formatMerchPrice(product.priceCents)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{product.note}</p>
          <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary">
            View product <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}
