import { fetchGoogleRating } from "../src/lib/google-places.mjs";

export default async function handler(_req, res) {
  const rating = await fetchGoogleRating();
  const live = rating.source === "places";
  const cdn = live
    ? "public, s-maxage=86400, stale-while-revalidate=86400"
    : "public, s-maxage=300, stale-while-revalidate=3600";
  res.setHeader("Vercel-CDN-Cache-Control", cdn);
  res.setHeader("CDN-Cache-Control", cdn);
  res.setHeader("Cache-Control", cdn);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json({
    average: rating.average,
    count: rating.count,
    checkedOn: rating.checkedOn,
    source: rating.source,
  });
}
