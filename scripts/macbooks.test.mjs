import assert from "node:assert/strict";
import test from "node:test";
import {
  COLLECTION_URL,
  fallbackPayload,
  familyFromProduct,
  normalizeCatalog,
  normalizeProduct,
  shopifyImageUrl,
} from "../src/lib/macbooks.mjs";

const sample = {
  title: "Apple MacBook Air 13″ (2020) · Intel Core i5 · 8GB RAM · 256GB SSD · Space Grey · Fair",
  handle: "apple-macbook-air-13-2020-intel-core-i5-8gb-ram-256gb-ssd-space-grey-fair",
  product_type: "MacBook Air",
  tags: [],
  variants: [
    {
      id: 58027788960068,
      price: "175.00",
      available: false,
      featured_image: {
        src: "https://cdn.shopify.com/s/files/1/0970/9499/2196/files/mg-real-air13-colours.jpg?v=1797709015",
      },
    },
  ],
  images: [
    {
      src: "https://cdn.shopify.com/s/files/1/0970/9499/2196/files/mg-real-air13-colours.jpg?v=1797709015",
    },
  ],
};

test("normalizes a Shopify MacBook into the public stock fields", () => {
  const product = normalizeProduct(sample);
  assert.equal(product?.title, sample.title);
  assert.equal(product?.handle, sample.handle);
  assert.equal(product?.price, 175);
  assert.equal(product?.available, false);
  assert.equal(product?.variantId, 58027788960068);
  assert.equal(product?.productType, "MacBook Air");
  assert.deepEqual(product?.tags, []);
  assert.equal(product?.family, "macbook-air");
  assert.match(product?.image ?? "", /^https:\/\/cdn\.shopify\.com\//);
});

test("a sold-out catalog returns no public stock", () => {
  const catalog = normalizeCatalog({ products: [sample] });
  assert.deepEqual(catalog, []);
});

test("the public catalog keeps only in-stock MacBooks", () => {
  const catalog = normalizeCatalog({
    products: [
      sample,
      {
        ...sample,
        title: "Apple MacBook Pro 13″ (2020) · M1 · 8GB RAM · 256GB SSD · Space Grey · Fair",
        handle: "apple-macbook-pro-13-2020-m1-8gb-ram-256gb-ssd-space-grey-fair",
        product_type: "MacBook Pro",
        variants: [{ id: 1, price: "310.00", available: true }],
        images: [{ src: "https://cdn.shopify.com/s/files/1/0970/9499/2196/files/mg-real-pro13-front.jpg" }],
      },
    ],
  });
  assert.equal(catalog?.length, 1);
  assert.equal(catalog?.[0]?.available, true);
  assert.equal(catalog?.[0]?.family, "macbook-pro");
  assert.equal(catalog?.some((product) => product.available === false), false);
});

test("Air and Pro families come from product type, title or tags", () => {
  assert.equal(familyFromProduct("MacBook Air", "Something", []), "macbook-air");
  assert.equal(familyFromProduct("", "Apple MacBook Pro 14", []), "macbook-pro");
  assert.equal(familyFromProduct("", "Laptop", ["MacBook Air"]), "macbook-air");
  assert.equal(familyFromProduct("iMac", "iMac 24", []), "imac");
  assert.equal(familyFromProduct("Accessory", "USB-C cable", []), null);
});

test("only real Shopify image hosts are accepted", () => {
  assert.equal(
    shopifyImageUrl("https://cdn.shopify.com/s/files/1/photo.jpg"),
    "https://cdn.shopify.com/s/files/1/photo.jpg",
  );
  assert.equal(shopifyImageUrl("https://example.com/ai-macbook.png"), null);
  assert.equal(shopifyImageUrl("/images/macbook-air-m1-silver-hero.webp"), null);
});

test("the fallback keeps a collection link and no invented stock", () => {
  const fallback = fallbackPayload();
  assert.equal(fallback.source, "fallback");
  assert.equal(fallback.collectionUrl, COLLECTION_URL);
  assert.deepEqual(fallback.products, []);
});
