import type {
  StructureConfig,
  StructureKey,
} from "@/modules/media-structure/types";

import { MOVIE_CONFIG } from "@/modules/media-structure-movie/configs";

export const STRUCTURES_CONFIG = {
  movie: MOVIE_CONFIG,
} satisfies Record<StructureKey, StructureConfig>;
