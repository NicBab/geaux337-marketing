"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { merchItems } from "../merch-catalog";
import { merchCartSummary } from "../merch-cart";
import { useMerchCart } from "../hooks/useMerchCart";

export function MerchCartLink({ onClick }: { onClick?: () => void }) {
  const { items } = useMerchCart();
  const { count } = merchCartSummary(items, merchItems);
  return (
    <Link
      href="/merch/cart"
      onClick={onClick}
      aria-label={`Shopping cart, ${count} items`}
      className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary"
    >
      <ShoppingBag className="size-5" aria-hidden />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 py-0.5 text-[10px] font-bold text-primary-foreground"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
