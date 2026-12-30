# Batch 25A — Merchandise storefront and cart preview

Repository-relative change manifest:

- Modify `src/features/merch/merch-catalog.ts`: preview products, variants, images, future sales-rank selector.
- Create `src/features/merch/merch.types.ts`: domain contracts.
- Create `src/features/merch/merch-cart.ts`: pure cart validation and operations.
- Create `src/features/merch/hooks/useMerchCart.ts`: persistent browser cart store.
- Modify `src/features/merch/components/MerchContent.tsx`: storefront composition.
- Modify `src/features/merch/components/MerchPreview.tsx`: three-product homepage section.
- Create `src/features/merch/components/MerchShop.tsx`: catalog search/filter/sort.
- Create `src/features/merch/components/MerchProductImage.tsx`: owned artwork display and missing-image state.
- Create `src/features/merch/components/MerchProductCard.tsx`: reusable card.
- Create `src/features/merch/components/MerchProductDetail.tsx`: gallery, variant and quantity selection.
- Create `src/features/merch/components/MerchCartLink.tsx`: accessible header cart count.
- Create `src/features/merch/components/MerchCartPage.tsx`: editable cart and subtotal.
- Create `src/app/merch/[slug]/page.tsx`: product route.
- Create `src/app/merch/cart/page.tsx`: cart route.
- Modify `src/components/layout/SiteHeader.tsx`: cart link on desktop/mobile.
- Create `tests/merch.test.mjs`: catalog/cart regressions.
- Create `BATCH-25A.md`: manifest and installation notes.

## Install

Extract this ZIP into the root of the existing geaux337-marketing repository,
overwriting matching paths. No dependency, database, Stripe, Clerk or environment
changes are required. Keep the existing public/images/merch assets.

From PowerShell in the marketing repository:

```powershell
npm run typecheck
node --test tests/merch.test.mjs
npm run build:clean
npm run dev:clean
```

The targeted tests use Node 24 (Node 22.18+ also supports native TS stripping).
Visit /merch, open a product, choose its option, add it to the cart, change
quantity, reload, remove an item, and check the site's homepage. Verify both
desktop and mobile.

## Scope and verification

- Storefront: category filters, search, sorting, responsive cards, product pages,
  image gallery, variants and quantity. The existing four preview products remain;
  the pictured Geaux Local Sunset Tee is an additional concept using the existing
  tee preview price. Cap styles and shirt size options are proposed, not inventory.
- The homepage selects exactly three items: stable catalog order until actual
  sales units are supplied; then descending sold quantity, stable ties. The
  catalog has no fabricated sales figures.
- The cart uses versioned browser storage, validated product and variant IDs,
  bounded quantities and integer-cent totals. It creates no orders and collects
  no payment. Prices, availability, variants, shipping, taxes, authenticated
  orders and Stripe will be server-authoritative in later batches.
- Reuses existing local artwork and crops it in the UI. Mug and crewneck display
  explicit missing-photo states until their own images are supplied.
- Prettier formatting, typecheck, targeted Node tests (5/5), full ESLint (no
  errors; pre-existing unused img import warning in contact/page.tsx), and
  production build passed. Manually reviewed route and feature placement.
- Browser acceptance attempted but not completed: the environment lacks the
  actual Chromium executable and Next start fails at network interface discovery.
  Please execute the manual browser smoke test above on your machine.
