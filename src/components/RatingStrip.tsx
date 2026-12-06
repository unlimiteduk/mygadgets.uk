import { Link } from "react-router";
import { Star } from "lucide-react";
import { useGoogleRating } from "@/components/useGoogleRating";

/** The Google summary already stored for the shop, linked to the reviews page. */
export default function RatingStrip({ className = "" }: { className?: string }) {
  const rating = useGoogleRating();
  const score = rating.average.toFixed(1);
  return (
    <Link
      to="/reviews/"
      className={`rating-inline repair-rating ${className}`.trim()}
      aria-label={`${score} out of 5 from ${rating.count} Google reviews`}
    >
      <span className="stars" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </span>
      {score}
      <span>· {rating.count} Google reviews</span>
    </Link>
  );
}
