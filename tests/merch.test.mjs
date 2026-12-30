import { test } from "node:test";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import {
  collectionImage,
  merchItems,
  selectFeaturedProducts,
  findMerchProduct,
} from "../src/features/merch/merch-catalog.ts";
import {
  parseMerchCart,
  updateMerchCart,
  merchCartSummary,
} from "../src/features/merch/merch-cart.ts";

const tee = { slug: merchItems[0].slug, variantId: "m", quantity: 2 };

test("future sales selector returns three items in stable preview order", () => {
  assert.deepEqual(
    selectFeaturedProducts(merchItems).map((p) => p.slug),
    merchItems.slice(0, 3).map((p) => p.slug),
  );
  assert.equal(new Set(merchItems.map((p) => p.slug)).size, merchItems.length);
  assert.equal(
    merchItems.some((p) => p.unitsSold !== undefined),
    false,
  );
  assert.equal(findMerchProduct("missing"), undefined);
});

test("sales ranking uses provided positive sales and stable ties without mutating catalog", () => {
  const products = merchItems.map((p, i) => ({
    ...p,
    unitsSold: i === 4 ? 50 : i === 3 ? 20 : 0,
  }));
  assert.deepEqual(
    selectFeaturedProducts(products).map((p) => p.slug),
    [products[4].slug, products[3].slug, products[0].slug],
  );
  assert.equal(products[0].slug, merchItems[0].slug);
});

test("cart merges matching variants, separates sizes, caps quantity, and calculates cents", () => {
  let cart = updateMerchCart([], tee, merchItems);
  cart = updateMerchCart(cart, { ...tee, quantity: 20 }, merchItems);
  cart = updateMerchCart(
    cart,
    { ...tee, variantId: "l", quantity: 1 },
    merchItems,
  );
  assert.deepEqual(
    cart.map((item) => item.quantity),
    [10, 1],
  );
  assert.deepEqual(merchCartSummary(cart, merchItems), {
    count: 11,
    subtotalCents: 35200,
  });
  cart = updateMerchCart(cart, { ...tee, quantity: 3 }, merchItems, "set");
  cart = updateMerchCart(
    cart,
    { ...tee, variantId: "l", quantity: 0 },
    merchItems,
    "set",
  );
  assert.deepEqual(cart, [{ ...tee, quantity: 3 }]);
});

test("cart restores saved quantities and rejects malformed, missing and invalid entries", () => {
  assert.deepEqual(parseMerchCart("invalid", merchItems), []);
  assert.deepEqual(
    parseMerchCart(
      JSON.stringify([
        tee,
        { ...tee, variantId: "bad" },
        { ...tee, slug: "bad" },
        { ...tee, quantity: 1.5 },
        null,
        { ...tee, quantity: -2 },
      ]),
      merchItems,
    ),
    [tee],
  );
  assert.deepEqual(
    updateMerchCart([], { ...tee, quantity: -1 }, merchItems),
    [],
  );
});

test("image crops stay within source dimensions and variants are unique", () => {
  for (const product of merchItems) {
    assert.equal(
      new Set(product.variants.map((v) => v.id)).size,
      product.variants.length,
    );
    for (const image of [
      ...product.images,
      ...product.variants.flatMap((v) => v.images ?? []),
    ]) {
      if (!image.crop) continue;
      const c = image.crop;
      assert.ok(
        c.x >= 0 &&
          c.y >= 0 &&
          c.x + c.width <= c.sourceWidth &&
          c.y + c.height <= c.sourceHeight,
      );
    }
  }
});

test("launch collection contains only five supplied designs with local images", () => {
  assert.deepEqual(
    merchItems.map((p) => p.slug),
    [
      "337-heavyweight-tee",
      "geaux-local-sunset-tee",
      "geaux337-blue-state-tee",
      "geaux-trucker-cap",
      "geaux337-vintage-hat",
    ],
  );
  assert.equal(merchItems.filter((p) => p.category === "Shirts").length, 3);
  assert.equal(merchItems.filter((p) => p.category === "Hats").length, 2);
  assert.ok(existsSync("public" + collectionImage));
  for (const product of merchItems) {
    assert.ok(product.images.length);
    for (const image of product.images)
      assert.ok(existsSync("public" + image.src));
  }
  assert.deepEqual(
    parseMerchCart(
      JSON.stringify([
        { ...tee, slug: "good-times-enamel-mug" },
        { ...tee, slug: "acadiana-crewneck" },
        { ...tee, slug: "geaux-trucker-cap", variantId: "script" },
      ]),
      merchItems,
    ),
    [],
  );
});
