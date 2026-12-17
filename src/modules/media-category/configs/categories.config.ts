import type { Category, CategoryKey } from "@/modules/media-category/types";

export const CATEGORIES_CONFIG = {
  "live-action-movie": {
    key: "live-action-movie",
    structure: "movie",
    singularTitle: "Filme Live-Action",
    pluralTitle: "Filmes Live-Action",
    slug: "filmes-live-action",
    url: "/categorias/filmes-live-action",
  },
} satisfies Record<CategoryKey, Category>;
