export const COLLECTION_URL: string;
export const PRODUCTS_URL: string;
export const STORE_ORIGIN: string;

export function fallbackPayload(): {
  source: "fallback";
  fetchedAt: null;
  collectionUrl: string;
  products: [];
};

export function familyFromProduct(
  productType: string,
  title: string,
  tags: string[],
): string | null;

export function shopifyImageUrl(src: unknown): string | null;

export function normalizeProduct(product: unknown): {
  title: string;
  handle: string;
  price: number;
  image: string;
  available: boolean;
  variantId: number;
  productType: string;
  tags: string[];
  family: string;
} | null;

export function normalizeCatalog(payload: unknown): Array<{
  title: string;
  handle: string;
  price: number;
  image: string;
  available: boolean;
  variantId: number;
  productType: string;
  tags: string[];
  family: string;
}> | null;

export function fetchMacbookStock(): Promise<{
  source: string;
  fetchedAt: string | null;
  collectionUrl: string;
  products: Array<{
    title: string;
    handle: string;
    price: number;
    image: string;
    available: boolean;
    variantId: number;
    productType: string;
    tags: string[];
    family: string;
  }>;
}>;

export function resetMacbookCache(): void;
