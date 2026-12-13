import type { Category, CategoryCode } from "@/modules/media-category/types";

export const CATEGORIES_CONFIG = {
  "board-game": {
    code: "board-game",
    singularTitle: "Jogo de Tabuleiro",
    pluralTitle: "Jogos de Tabuleiro",
    url: "/categorias/jogos-de-tabuleiro",
    slug: "jogos-de-tabuleiro",
    structure: "game",
  },
} satisfies Record<CategoryCode, Category>;
