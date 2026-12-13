import type {
  CategoryCode,
  Category,
} from "@/modules/media/modules/category/types";

export const CATEGORIES_CONFIG = {
  "board-game": {
    code: "board-game",
    url: "/categorias/jogos-de-tabuleiro",
    title: "Jogos de Tabuleiro",
    structure: "game",
  },
} satisfies Record<CategoryCode, Category>;
