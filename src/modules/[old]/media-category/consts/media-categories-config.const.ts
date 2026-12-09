import type {
  MediaCategoryCode,
  MediaCategoryInfo,
} from "@/modules/[old]/media-category/types";

export const MEDIA_CATEGORIES_CONFIG = {
  anime: {
    url: "/animes",
    label: "Animes",
    structure: "episodic",
  },
  serie: {
    url: "/series",
    label: "Séries",
    structure: "episodic",
  },
  cartoon: {
    url: "/desenhos-animados",
    label: "Desenhos Animados",
    structure: "episodic",
  },

  "animated-movie": {
    url: "/filmes-animados",
    label: "Filmes Animados",
    structure: "movie",
  },
  "live-action-movie": {
    url: "/files-live-action",
    label: "Filmes Live-Action",
    structure: "movie",
  },
  book: {
    url: "/livros",
    label: "Livros",
    structure: "book",
  },

  "video-game": {
    url: "/jogos-eletronicos",
    label: "Jogos Eletrônicos",
    structure: "game",
  },
  "board-game": {
    url: "/jogos-de-tabuleiro",
    label: "Jogos de Tabuleiro",
    structure: "game",
  },

  comic: {
    url: "/comics",
    label: "Comics",
    structure: "volume",
  },
  manga: {
    url: "/mangas",
    label: "Mangás",
    structure: "volume",
  },

  music: {
    url: "/musicas",
    label: "Músicas",
    structure: "music",
  },
} satisfies Record<MediaCategoryCode, MediaCategoryInfo>;
