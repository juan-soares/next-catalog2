import type { MediaPopulatedDoc, MediaView } from "@/modules/media/types";

import { mapMovieMediaDocToMovieMediaView } from "@/modules/media-structure-movie/mappers";
import { mapMediaBaseDocToMediaBaseView } from "@/modules/media-base/mappers";

export function mapMediaDocToMediaView(doc: MediaPopulatedDoc): MediaView {
  switch (doc.structure) {
    case "movie":
      return mapMovieMediaDocToMovieMediaView(doc);

    default:
      return {
        ...mapMediaBaseDocToMediaBaseView(doc),
        category: doc.category,
        structure: doc.structure,
      };
  }
}
