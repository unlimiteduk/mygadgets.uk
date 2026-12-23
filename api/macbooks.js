import { fetchMacbookStock } from "../src/lib/macbooks.mjs";

export default async function handler(_req, res) {
  const stock = await fetchMacbookStock();
  const live = stock.source === "shopify" || stock.source === "stale";
  const cdn = live
    ? "public, s-maxage=600, stale-while-revalidate=600"
    : "public, s-maxage=60, stale-while-revalidate=300";
  res.setHeader("Vercel-CDN-Cache-Control", cdn);
  res.setHeader("CDN-Cache-Control", cdn);
  res.setHeader("Cache-Control", cdn);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json(stock);
}
