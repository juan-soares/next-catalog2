import type {
  StructureComponentsConfig,
  StructureKey,
} from "@/modules/media-structure/types";
import {
  CreateMovieForm,
  MoviePage,
  MoviesPage,
} from "@/modules/media-structure/movie/components";

export const COMPONENTS_BY_STRUCTURE_CONFIG = {
  movie: {
    create: CreateMovieForm,
    list: MoviesPage,
    media: MoviePage,
  },
} satisfies Record<StructureKey, StructureComponentsConfig>;
