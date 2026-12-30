import type { MerchCartItem, MerchProduct } from "./merch.types";

export const MAX_MERCH_QUANTITY = 10;
export const MERCH_CART_KEY = "geaux337:merch-cart:v1";

export function cartItemKey(item: Pick<MerchCartItem, "slug" | "variantId">) {
  return JSON.stringify([item.slug, item.variantId]);
}

export function updateMerchCart(
  items: readonly MerchCartItem[],
  item: MerchCartItem,
  products: readonly MerchProduct[],
  mode: "add" | "set" = "add",
): MerchCartItem[] {
  const product = products.find((p) => p.slug === item.slug);
  if (
    !product?.variants.some((v) => v.id === item.variantId) ||
    !Number.isInteger(item.quantity) ||
    item.quantity < 0
  )
    return [...items];
  const key = cartItemKey(item);
  const existing = items.find((line) => cartItemKey(line) === key);
  const quantity = Math.min(
    MAX_MERCH_QUANTITY,
    item.quantity + (mode === "add" ? (existing?.quantity ?? 0) : 0),
  );
  if (quantity === 0) return items.filter((line) => cartItemKey(line) !== key);
  const line = { slug: item.slug, variantId: item.variantId, quantity };
  return existing
    ? items.map((previous) => (cartItemKey(previous) === key ? line : previous))
    : [...items, line];
}

export function parseMerchCart(
  raw: string | null,
  products: readonly MerchProduct[],
): MerchCartItem[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.reduce<MerchCartItem[]>((items, entry: unknown) => {
      if (!entry || typeof entry !== "object") return items;
      const { slug, variantId, quantity } = entry as Partial<MerchCartItem>;
      if (
        typeof slug !== "string" ||
        typeof variantId !== "string" ||
        typeof quantity !== "number" ||
        quantity < 1
      )
        return items;
      return updateMerchCart(items, { slug, variantId, quantity }, products);
    }, []);
  } catch {
    return [];
  }
}

export function merchCartSummary(
  items: readonly MerchCartItem[],
  products: readonly MerchProduct[],
) {
  return items.reduce(
    (summary, item) => {
      const product = products.find((p) => p.slug === item.slug);
      if (!product) return summary;
      return {
        count: summary.count + item.quantity,
        subtotalCents:
          summary.subtotalCents + product.priceCents * item.quantity,
      };
    },
    { count: 0, subtotalCents: 0 },
  );
}
