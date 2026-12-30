"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatMerchPrice } from "../merch-catalog";
import { MAX_MERCH_QUANTITY } from "../merch-cart";
import { useMerchCart } from "../hooks/useMerchCart";
import type { MerchProduct } from "../merch.types";
import { MerchProductImage } from "./MerchProductImage";

export function MerchProductDetail({ product }: { product: MerchProduct }) {
  const [variantId, setVariantId] = useState(
    product.variants.length === 1 ? product.variants[0].id : "",
  );
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useMerchCart();
  const variant = product.variants.find((v) => v.id === variantId);
  const images = variant?.images ?? product.images;
  const existing =
    cart.items.find(
      (item) => item.slug === product.slug && item.variantId === variantId,
    )?.quantity ?? 0;
  const canAdd = !!variant && existing + quantity <= MAX_MERCH_QUANTITY;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-24">
      <Link
        href="/merch"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to shop
      </Link>
      <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <div className="overflow-hidden rounded-xl border border-border">
            <MerchProductImage image={images[imageIndex] ?? images[0]} />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((image, index) => (
                <button
                  key={image.alt}
                  type="button"
                  aria-label={image.alt}
                  aria-pressed={index === imageIndex}
                  onClick={() => setImageIndex(index)}
                  className={`w-20 overflow-hidden rounded-lg border-2 ${index === imageIndex ? "border-primary" : "border-border"}`}
                >
                  <MerchProductImage image={image} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-5">
          <p className="text-sm text-primary">{product.category}</p>
          <h1 className="font-display text-4xl uppercase sm:text-5xl">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold">
            {formatMerchPrice(product.priceCents)}
          </p>
          <p className="text-sm text-muted-foreground">{product.note}</p>
          <p className="leading-relaxed">{product.description}</p>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">
              {product.category === "Hats"
                ? "Color"
                : product.category === "Accessories"
                  ? "Option"
                  : "Size"}
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((option) => (
                <button
                  type="button"
                  key={option.id}
                  aria-pressed={variantId === option.id}
                  onClick={() => {
                    setVariantId(option.id);
                    setImageIndex(0);
                    setAdded(false);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${variantId === option.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex items-center gap-3 text-sm font-semibold">
            Quantity
            <select
              value={quantity}
              onChange={(e) => {
                setQuantity(Number(e.target.value));
                setAdded(false);
              }}
              className="rounded-lg border border-border bg-card px-4 py-2"
            >
              {Array.from({ length: MAX_MERCH_QUANTITY }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <Button
            size="lg"
            className="h-12 w-full"
            disabled={!canAdd}
            onClick={() => {
              if (!canAdd) return;
              cart.add({ slug: product.slug, variantId, quantity });
              setAdded(true);
            }}
          >
            <ShoppingBag /> Add to cart
          </Button>
          <p className="text-sm text-muted-foreground" role="status">
            {added
              ? "Added to your cart."
              : !variant
                ? "Choose an option to add this product."
                : !canAdd
                  ? "Your cart can contain up to 10 per option."
                  : "Collection preview. Checkout is not available yet."}
          </p>
          {added && (
            <Button asChild variant="outline" className="w-full">
              <Link href="/merch/cart">View cart</Link>
            </Button>
          )}
          <p className="border-t border-border pt-4 text-xs text-muted-foreground">
            Preview pricing, sizing and designs are subject to confirmation. No
            payment will be collected yet.
          </p>
        </div>
      </div>
    </div>
  );
}
