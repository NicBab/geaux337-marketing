export type MerchCategory = "Shirts" | "Hats" | "Accessories" | "Sweatshirts";

export interface MerchImage {
  src: string;
  alt: string;
  // Source rectangle in pixels, displayed without modifying the original image.
  crop?: {
    sourceWidth: number;
    sourceHeight: number;
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface MerchVariant {
  id: string;
  label: string;
  images?: MerchImage[];
}

export interface MerchProduct {
  slug: string;
  name: string;
  category: MerchCategory;
  priceCents: number;
  note: string;
  description: string;
  images: MerchImage[];
  variants: MerchVariant[];
  unitsSold?: number;
}

export interface MerchCartItem {
  slug: string;
  variantId: string;
  quantity: number;
}
