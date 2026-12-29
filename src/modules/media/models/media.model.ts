import "server-only";

import { MovieModel } from "@/modules/media-movie/models";

export const MediaModel = {
  movie: MovieModel,
} as const;
