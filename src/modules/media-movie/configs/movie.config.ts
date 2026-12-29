import type { MediaStructureConfig } from "@/modules/media/types";

import { MovieFields } from "@/modules/media-movie/components";

export const MOVIE_CONFIG: MediaStructureConfig = {
  categories: ["live-action-movie", "animation-movie"],
  filters: [],
  populate: [],

  tabs: ["info"],

  fields: MovieFields,
};
