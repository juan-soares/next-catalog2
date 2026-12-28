import type { MovieCategoryKey } from "@/modules/media-structure-movie/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type MovieData = {
  category: MovieCategoryKey;
  structure: Extract<StructureKey, "movie">;
};
