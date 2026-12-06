import type { PhotoCredit } from "@/data/photo-credits";

export default function ImageCredit({ credit }: { credit: PhotoCredit }) {
  return (
    <>
      Photo:{" "}
      <a href={credit.authorUrl} target="_blank" rel="noopener">
        {credit.author}
      </a>
      {", "}
      <a href={credit.licenceUrl} target="_blank" rel="noopener">
        {credit.licence}
      </a>
      {", via "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener">
        Wikimedia Commons
      </a>
      {". "}
      {credit.changes}
    </>
  );
}
