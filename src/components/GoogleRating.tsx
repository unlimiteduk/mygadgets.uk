import { useEffect, useState, type ReactNode } from "react";
import { acceptGoogleRating, readGoogleRating } from "@/data/reviews";
import { GoogleRatingContext } from "@/components/useGoogleRating";

export function GoogleRatingProvider({ children }: { children: ReactNode }) {
  const [rating, setRating] = useState(readGoogleRating);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/google-rating/", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: unknown) => {
        const next = acceptGoogleRating(payload);
        if (!next) return;
        setRating((current) =>
          current.average === next.average &&
          current.count === next.count &&
          current.checkedOn === next.checkedOn
            ? current
            : next,
        );
      })
      .catch(() => {
        /* Missing API, preview without the function, or a bad payload: keep the snapshot. */
      });
    return () => controller.abort();
  }, []);

  return <GoogleRatingContext.Provider value={rating}>{children}</GoogleRatingContext.Provider>;
}
