"use client";
import { useSyncExternalStore } from "react";
import { merchItems } from "../merch-catalog";
import { MERCH_CART_KEY, parseMerchCart, updateMerchCart } from "../merch-cart";
import type { MerchCartItem } from "../merch.types";

const empty: MerchCartItem[] = [];
let rawCache: string | null | undefined;
let snapshot = empty;
const listeners = new Set<() => void>();

function getSnapshot() {
  try {
    const raw = window.localStorage.getItem(MERCH_CART_KEY);
    if (raw !== rawCache) {
      rawCache = raw;
      snapshot = parseMerchCart(raw, merchItems);
    }
  } catch {
    // Keep the in-memory cart functional if browser storage is disabled.
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  function onStorage(event: StorageEvent) {
    if (event.key === MERCH_CART_KEY || event.key === null) listener();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function change(item: MerchCartItem, mode: "add" | "set") {
  snapshot = updateMerchCart(getSnapshot(), item, merchItems, mode);
  rawCache = JSON.stringify(snapshot);
  try {
    window.localStorage.setItem(MERCH_CART_KEY, rawCache);
  } catch {
    // Cart remains available for this session.
  }
  listeners.forEach((listener) => listener());
}

export function useMerchCart() {
  return {
    items: useSyncExternalStore(subscribe, getSnapshot, () => empty),
    add: (item: MerchCartItem) => change(item, "add"),
    setQuantity: (item: MerchCartItem) => change(item, "set"),
  };
}
