import type { MerchProduct, MerchVariant } from "./merch.types";

const blackTee = "/images/merch/black-tee.webp";
const shirtSizes = (): MerchVariant[] =>
  ["S", "M", "L", "XL", "2XL"].map((size) => ({
    id: size.toLowerCase(),
    label: size,
  }));

export const collectionImage = "/images/merch/apparel-collection.webp";

// Preview prices and options; no live inventory or sales fixtures.
export const merchItems: MerchProduct[] = [
  {
    slug: "337-heavyweight-tee",
    name: "Geaux337 Black Tee",
    category: "Shirts",
    priceCents: 3200,
    note: "Black · front and back print",
    description:
      "Black tee with Leauxcal script on the front and an Acadiana fleur-de-lis and Geaux337 script on the back.",
    images: [
      {
        src: blackTee,
        alt: "Black Geaux337 tee, front",
        crop: {
          sourceWidth: 1774,
          sourceHeight: 887,
          x: 0,
          y: 0,
          width: 887,
          height: 887,
        },
      },
      {
        src: blackTee,
        alt: "Black Geaux337 tee, back",
        crop: {
          sourceWidth: 1774,
          sourceHeight: 887,
          x: 887,
          y: 0,
          width: 887,
          height: 887,
        },
      },
    ],
    variants: shirtSizes(),
  },
  {
    slug: "geaux-local-sunset-tee",
    name: "Geaux337 Bayou Sunset Tee",
    category: "Shirts",
    priceCents: 3200,
    note: "Ivory · bayou sunset artwork",
    description:
      "Ivory tee featuring cypress silhouettes, a bayou sunset and Geaux337 script.",
    images: [
      {
        src: "/images/merch/bayou-sunset-tee.webp",
        alt: "Geaux337 ivory bayou sunset tee",
      },
    ],
    variants: shirtSizes(),
  },
  {
    slug: "geaux337-blue-state-tee",
    name: "Geaux337 Blue State Tee",
    category: "Shirts",
    priceCents: 3200,
    note: "Navy · Louisiana outline",
    description:
      "Navy tee with a distressed Louisiana outline, bayou artwork and Geaux337 lettering.",
    images: [
      {
        src: "/images/merch/blue-state-tee.webp",
        alt: "Geaux337 navy Louisiana state tee",
      },
    ],
    variants: shirtSizes(),
  },
  {
    slug: "geaux-trucker-cap",
    name: "Geaux337 Black Trucker Hat",
    category: "Hats",
    priceCents: 2800,
    note: "Black · mesh back",
    description:
      "Black trucker hat with Acadiana fleur-de-lis, Geaux337 lettering and Louisiana side detail.",
    images: [
      {
        src: "/images/merch/black-hat.webp",
        alt: "Geaux337 black trucker hat",
      },
    ],
    variants: [{ id: "original", label: "Black" }],
  },
  {
    slug: "geaux337-vintage-hat",
    name: "Geaux337 Vintage Hat",
    category: "Hats",
    priceCents: 2800,
    note: "Ivory and navy · gold rope",
    description:
      "Vintage-inspired ivory and navy hat with a gold rope and Acadiana fleur-de-lis.",
    images: [
      {
        src: "/images/merch/vintage-hat.webp",
        alt: "Geaux337 ivory and navy vintage hat",
      },
    ],
    variants: [{ id: "vintage", label: "Ivory / navy" }],
  },
];

export const merchCategories = ["All", "Shirts", "Hats"] as const;
export const formatMerchPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

export function findMerchProduct(slug: string) {
  return merchItems.find((product) => product.slug === slug);
}

export function selectFeaturedProducts(products: readonly MerchProduct[]) {
  const sold = (product: MerchProduct) =>
    Number.isFinite(product.unitsSold) && (product.unitsSold ?? 0) > 0
      ? product.unitsSold!
      : 0;
  return [...products].sort((a, b) => sold(b) - sold(a)).slice(0, 3);
}
