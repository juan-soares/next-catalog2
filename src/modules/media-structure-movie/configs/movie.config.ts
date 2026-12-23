import type { StructureConfig } from "@/modules/media-structure/types";
import { CreateMovieForm } from "@/modules/media-structure-movie/components";

export const MOVIE_CONFIG: StructureConfig = {
  filters: [
    "language",
    "universe",
    "edition",
    "gameplay",
    "genre",
    "mode",
    "theme",
  ],
  categories: ["live-action-movie"],

  createForm: CreateMovieForm,
};
