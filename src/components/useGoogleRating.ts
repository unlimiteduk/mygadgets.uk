import { createContext, useContext } from "react";
import { readGoogleRating, type GoogleRating } from "@/data/reviews";

export const GoogleRatingContext = createContext<GoogleRating>(readGoogleRating());

export function useGoogleRating(): GoogleRating {
  return useContext(GoogleRatingContext);
}
