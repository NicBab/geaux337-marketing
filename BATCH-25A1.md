# Batch 25A.1 — Launch collection

Manifest (marketing repository):

- Modify merch catalog: src/features/merch/merch-catalog.ts.
- Modify merch/home composition: src/features/merch/components/MerchContent.tsx and MerchPreview.tsx.
- Modify product option label: src/features/merch/components/MerchProductDetail.tsx.
- Modify targeted regression: tests/merch.test.mjs.
- Create original supplied assets under public/images/merch/: black-tee.webp, bayou-sunset-tee.webp, blue-state-tee.webp, black-hat.webp, vintage-hat.webp, apparel-collection.webp.
- Create BATCH-25A1.md (installation and verification).

## Install and verify

Extract into the existing geaux337-marketing repository after Batch 25A. The supplied images are included with the exact original bytes; no new dependencies. Run npm run dev:clean.

The shop now contains only three shirts and two hats. The PageHero component is restored with the new collection artwork; the homepage uses the same artwork in place of the three preview cards, with the approved section spacing and heading. Existing product detail, cart and search/filter/sort behavior is preserved. The three-product sales selection helper remains available for future data-driven use. Prices ($32 shirts, $28 hats) and shirt sizes remain preview values; inventory and checkout are not enabled. The blue state tee asset supplied is 171 × 214 pixels; use a higher-resolution original later for clearer display. Removed product/variant IDs are filtered from saved browser carts.

Production build and six targeted merchandise tests passed. Built shop HTML confirms the hero and exactly five product cards. Browser visual acceptance remains pending.
