import { fetchGoogleRating } from "../src/lib/google-places.mjs";

export default async function handler(_req, res) {
  const rating = await fetchGoogleRating();
  const live = rating.source === "places";
  res.setHeader(
    "Cache-Control",
    live
      ? "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400"
      : "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
  );
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json({
    average: rating.average,
    count: rating.count,
    checkedOn: rating.checkedOn,
    source: rating.source,
  });
}
