"use client";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  findMerchProduct,
  formatMerchPrice,
  merchItems,
} from "../merch-catalog";
import {
  cartItemKey,
  MAX_MERCH_QUANTITY,
  merchCartSummary,
} from "../merch-cart";
import { useMerchCart } from "../hooks/useMerchCart";
import { MerchProductImage } from "./MerchProductImage";

export function MerchCartPage() {
  const { items, setQuantity } = useMerchCart();
  const summary = merchCartSummary(items, merchItems);
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-24">
      <Link
        href="/merch"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden /> Continue shopping
      </Link>
      <h1 className="my-6 font-display text-4xl uppercase sm:text-5xl">
        Your cart
      </h1>
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-border p-12 text-center">
          <ShoppingBag className="size-9 text-muted-foreground" aria-hidden />
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <Button asChild>
            <Link href="/merch">Browse merchandise</Link>
          </Button>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {items.map((item) => {
              const product = findMerchProduct(item.slug);
              const variant = product?.variants.find(
                (v) => v.id === item.variantId,
              );
              if (!product || !variant) return null;
              return (
                <li
                  key={cartItemKey(item)}
                  className="flex gap-3 p-3 sm:gap-4 sm:p-4"
                >
                  <Link
                    href={`/merch/${product.slug}`}
                    className="w-20 shrink-0 self-start overflow-hidden rounded-lg sm:w-28"
                  >
                    <MerchProductImage
                      image={variant.images?.[0] ?? product.images[0]}
                    />
                  </Link>
                  <div className="min-w-0 flex-1 space-y-2">
                    <Link
                      href={`/merch/${product.slug}`}
                      className="font-semibold hover:text-primary"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {variant.label} · {formatMerchPrice(product.priceCents)}{" "}
                      each
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex items-center gap-2 text-xs">
                        Qty{" "}
                        <select
                          aria-label={`Quantity for ${product.name}, ${variant.label}`}
                          className="rounded-lg border border-border bg-background p-2"
                          value={item.quantity}
                          onChange={(e) =>
                            setQuantity({
                              ...item,
                              quantity: Number(e.target.value),
                            })
                          }
                        >
                          {Array.from(
                            { length: MAX_MERCH_QUANTITY },
                            (_, i) => (
                              <option key={i + 1} value={i + 1}>
                                {i + 1}
                              </option>
                            ),
                          )}
                        </select>
                      </label>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Remove ${product.name}, ${variant.label}`}
                        onClick={() => setQuantity({ ...item, quantity: 0 })}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums">
                    {formatMerchPrice(product.priceCents * item.quantity)}
                  </p>
                </li>
              );
            })}
          </ul>
          <aside className="space-y-4 rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <div className="flex justify-between gap-3 text-sm">
              <span>Subtotal ({summary.count} items)</span>
              <strong>{formatMerchPrice(summary.subtotalCents)}</strong>
            </div>
            <p className="border-t border-border pt-4 text-xs text-muted-foreground">
              Shipping and taxes will be calculated when checkout launches.
            </p>
            <Button disabled size="lg" className="h-12 w-full">
              Checkout coming soon
            </Button>
            <p className="text-xs text-muted-foreground">
              Your cart is saved on this browser. No orders or payments are
              placed yet.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
