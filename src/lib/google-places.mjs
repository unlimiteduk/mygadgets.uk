/**
 * Google Places API (New) Place Details for the shop rating.
 * Shared by the prerender step and /api/google-rating.
 * A missing key, a failed request, or a payload that is not a real rating
 * returns the last-known summary. Nothing here estimates a number.
 */

export const FALLBACK_RATING = {
  average: 5,
  count: 108,
  checkedOn: "27 November 2026",
  source: "fallback",
};

const DAY_MS = 24 * 60 * 60 * 1000;

let cached = null;
let cachedAt = 0;

export function londonCheckedOn(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(date);
}

/** @param {unknown} payload */
export function ratingFromPlaces(payload) {
  if (!payload || typeof payload !== "object") return null;
  const row = /** @type {Record<string, unknown>} */ (payload);
  const average = row.rating;
  const count = row.userRatingCount;
  if (typeof average !== "number" || !Number.isFinite(average) || average < 1 || average > 5) {
    return null;
  }
  if (typeof count !== "number" || !Number.isInteger(count) || count < 0) return null;
  return {
    average,
    count,
    checkedOn: londonCheckedOn(),
    source: "places",
  };
}

async function fetchFresh() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return { ...FALLBACK_RATING };
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount",
        },
      },
    );
    if (!response.ok) return { ...FALLBACK_RATING };
    return ratingFromPlaces(await response.json()) ?? { ...FALLBACK_RATING };
  } catch {
    return { ...FALLBACK_RATING };
  }
}

export async function fetchGoogleRating() {
  if (cached && Date.now() - cachedAt < DAY_MS) return cached;
  const rating = await fetchFresh();
  if (rating.source === "places") {
    cached = rating;
    cachedAt = Date.now();
  }
  return rating;
}
