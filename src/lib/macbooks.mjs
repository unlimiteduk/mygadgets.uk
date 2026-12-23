/**
 * Live MacBook stock from the Shopify store at https://mygadgets.uk.
 * Shared by /api/macbooks and local Vite middleware.
 * Cloudflare sometimes challenges non-browser clients, so a failed fetch
 * returns the last good payload or a clean fallback with the collection link.
 */

export const COLLECTION_URL = "https://mygadgets.uk/collections/all-macbooks";
export const PRODUCTS_URL = "https://mygadgets.uk/products.json?limit=250";
export const STORE_ORIGIN = "https://mygadgets.uk";

const CACHE_TTL_MS = 10 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

/** @type {ReturnType<typeof livePayload> | null} */
let lastGood = null;
let lastGoodAt = 0;

export function fallbackPayload() {
  return {
    source: "fallback",
    fetchedAt: null,
    collectionUrl: COLLECTION_URL,
    products: [],
  };
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** @param {unknown} tags */
function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.filter((tag) => typeof tag === "string" && tag.trim()).map((tag) => tag.trim());
  }
  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * @param {string} productType
 * @param {string} title
 * @param {string[]} tags
 */
export function familyFromProduct(productType, title, tags) {
  const haystack = [productType, title, ...tags].join(" ").toLowerCase();
  if (haystack.includes("macbook air")) return "macbook-air";
  if (haystack.includes("macbook pro")) return "macbook-pro";
  if (haystack.includes("imac")) return "imac";
  if (haystack.includes("macbook")) return "macbook";
  return null;
}

/** @param {unknown} src */
export function shopifyImageUrl(src) {
  if (typeof src !== "string" || !src) return null;
  try {
    const url = new URL(src);
    if (url.protocol !== "https:") return null;
    const host = url.hostname;
    if (host === "cdn.shopify.com") return url.toString();
    if ((host === "mygadgets.uk" || host === "www.mygadgets.uk") && url.pathname.startsWith("/cdn/")) {
      return url.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * @param {unknown} product
 * @returns {null | {
 *   title: string,
 *   handle: string,
 *   price: number,
 *   image: string,
 *   available: boolean,
 *   variantId: number,
 *   productType: string,
 *   tags: string[],
 *   family: string,
 * }}
 */
export function normalizeProduct(product) {
  if (!isRecord(product)) return null;
  const title = typeof product.title === "string" ? product.title.trim() : "";
  const handle = typeof product.handle === "string" ? product.handle.trim() : "";
  if (!title || !handle) return null;

  const productType = typeof product.product_type === "string" ? product.product_type.trim() : "";
  const tags = normalizeTags(product.tags);
  const family = familyFromProduct(productType, title, tags);
  if (!family) return null;

  const variants = Array.isArray(product.variants) ? product.variants.filter(isRecord) : [];
  if (!variants.length) return null;
  const chosen =
    variants.find((variant) => variant.available === true) ?? variants[0];
  const variantId = Number(chosen.id);
  const price = Number(chosen.price);
  if (!Number.isInteger(variantId) || variantId <= 0) return null;
  if (!Number.isFinite(price) || price < 0) return null;

  const images = Array.isArray(product.images) ? product.images : [];
  const featured = isRecord(chosen.featured_image) ? chosen.featured_image.src : null;
  const firstImage = isRecord(images[0]) ? images[0].src : null;
  const image = shopifyImageUrl(featured) ?? shopifyImageUrl(firstImage);
  if (!image) return null;

  return {
    title,
    handle,
    price,
    image,
    available: variants.some((variant) => variant.available === true),
    variantId,
    productType,
    tags,
    family,
  };
}

/** @param {unknown} payload */
export function normalizeCatalog(payload) {
  if (!isRecord(payload) || !Array.isArray(payload.products)) return null;
  const products = payload.products
    .map((product) => normalizeProduct(product))
    .filter((product) => product !== null);
  products.sort((a, b) => Number(b.available) - Number(a.available));
  return products;
}

/**
 * @param {NonNullable<ReturnType<typeof normalizeCatalog>>} products
 * @param {string} source
 * @param {string | null} fetchedAt
 */
function livePayload(products, source, fetchedAt) {
  return {
    source,
    fetchedAt,
    collectionUrl: COLLECTION_URL,
    products,
  };
}

function looksLikeJson(text, contentType) {
  if (contentType && contentType.includes("application/json")) return true;
  const trimmed = text.trim();
  return trimmed.startsWith("{") || trimmed.startsWith("[");
}

async function fetchShopifyCatalog() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(PRODUCTS_URL, {
      signal: controller.signal,
      headers: {
        Accept: "application/json,text/plain,*/*",
        "Accept-Language": "en-GB,en;q=0.9",
        "User-Agent": BROWSER_UA,
      },
    });
    const contentType = response.headers.get("content-type") ?? "";
    const text = await response.text();
    if (!response.ok || !looksLikeJson(text, contentType)) {
      return null;
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return null;
    }
    return normalizeCatalog(parsed);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchMacbookStock() {
  const now = Date.now();
  if (lastGood && now - lastGoodAt < CACHE_TTL_MS) {
    return lastGood;
  }

  const products = await fetchShopifyCatalog();
  if (products) {
    lastGood = livePayload(products, "shopify", new Date().toISOString());
    lastGoodAt = now;
    return lastGood;
  }

  if (lastGood) {
    return { ...lastGood, source: "stale" };
  }

  return fallbackPayload();
}

/** Test helper: clear the in-memory last-good cache. */
export function resetMacbookCache() {
  lastGood = null;
  lastGoodAt = 0;
}
