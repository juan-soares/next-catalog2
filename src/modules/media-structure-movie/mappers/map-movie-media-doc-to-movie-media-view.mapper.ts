import type {
  MovideMediaPopulatedDoc,
  MovieMediaView,
} from "@/modules/media-structure-movie/types";

import { mapMediaBaseDocToMediaBaseView } from "@/modules/media-base/mappers";

export function mapMovieMediaDocToMovieMediaView(
  doc: MovideMediaPopulatedDoc,
): MovieMediaView {
  const base = mapMediaBaseDocToMediaBaseView(doc);

  return {
    ...base,
    category: "live-action-movie",
    structure: "movie",
  };
}
