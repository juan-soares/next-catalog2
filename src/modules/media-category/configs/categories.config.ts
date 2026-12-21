import type {
  CategoryKey,
  CategoryConfig,
} from "@/modules/media-category/types";

export const CATEGORIES_CONFIG = {
  "live-action-movie": {
    key: "live-action-movie",
    structure: "movie",
    url: "/categorias/filmes-live-action",
    singularTitle: "Filme Live-Action",
    pluralTitle: "Filmes Live-Action",
  },
} satisfies Record<CategoryKey, CategoryConfig>;
