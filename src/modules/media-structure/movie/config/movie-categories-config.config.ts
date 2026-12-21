import type { Category } from "@/modules/media-category/types";
import type { MovieCategoryKey } from "@/modules/media-structure/movie/types";

export const MOVIE_CATEGORIES_CONFIG = {
  "live-action-movie": {
    singularTitle: "Filme Live-Action",
    pluralTitle: "Filmes Live-Action",
    structure: "movie",
    url: "/categorias/filmes-live-action",
  },

  "animated-movie": {
    singularTitle: "Filme Animado",
    pluralTitle: "Filmes Animados",
    structure: "movie",
    url: "/categorias/filmes-animados",
  },
} satisfies Record<MovieCategoryKey, Category>;
