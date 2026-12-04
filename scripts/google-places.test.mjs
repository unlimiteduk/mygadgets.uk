import assert from "node:assert/strict";
import test from "node:test";
import { FALLBACK_RATING, ratingFromPlaces } from "../src/lib/google-places.mjs";

test("a Places rating and review count are kept as returned", () => {
  const rating = ratingFromPlaces({ rating: 4.9, userRatingCount: 120 });
  assert.equal(rating?.average, 4.9);
  assert.equal(rating?.count, 120);
  assert.equal(rating?.source, "places");
});

test("missing or impossible Places fields are rejected", () => {
  assert.equal(ratingFromPlaces(null), null);
  assert.equal(ratingFromPlaces({}), null);
  assert.equal(ratingFromPlaces({ rating: 5 }), null);
  assert.equal(ratingFromPlaces({ userRatingCount: 108 }), null);
  assert.equal(ratingFromPlaces({ rating: 0, userRatingCount: 108 }), null);
  assert.equal(ratingFromPlaces({ rating: 6, userRatingCount: 108 }), null);
  assert.equal(ratingFromPlaces({ rating: 5, userRatingCount: 10.5 }), null);
  assert.equal(ratingFromPlaces({ rating: 5, userRatingCount: -1 }), null);
});

test("the fallback is the last checked summary, not a guess", () => {
  assert.deepEqual(
    { average: FALLBACK_RATING.average, count: FALLBACK_RATING.count, source: FALLBACK_RATING.source },
    { average: 5, count: 108, source: "fallback" },
  );
  assert.equal(FALLBACK_RATING.checkedOn, "27 November 2026");
});
