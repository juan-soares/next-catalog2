import type { CategoryConfig, CategoryKey } from "@/modules/category/types";

export const CATEGORIES_CONFIG = {
  "live-action-movie": {
    key: "live-action-movie",
    structure: "movie",
    url: "/categorias/filmes-live-action",
    singularTitle: "Filme Live-Action",
    pluralTitle: "Filmes Live-Action",
  },

  "animation-movie": {
    key: "animation-movie",
    structure: "movie",
    url: "/categorias/filmes-de-animacao",
    singularTitle: "Filme de Animação",
    pluralTitle: "Filmes de Animação",
  },
} satisfies Record<CategoryKey, CategoryConfig>;
