import type {
  AttributeType,
  AttributeTypeCode,
} from "@/modules/attribute/types";

export const ATTRIBUTE_TYPES_CONFIG = {
  language: {
    code: "language",
    title: "Idiomas",
    singularTitle: "Idioma",
  },

  universe: {
    code: "universe",
    title: "Universos",
    singularTitle: "Universo",
  },

  genre: {
    code: "genre",
    title: "Gêneros",
    singularTitle: "Gênero",
  },

  theme: {
    code: "theme",
    title: "Temáticas",
    singularTitle: "Temática",
  },

  edition: {
    code: "edition",
    title: "Edições",
    singularTitle: "Edição",
  },

  mode: {
    code: "mode",
    title: "Modos",
    singularTitle: "Modo",
  },

  gameplay: {
    code: "gameplay",
    title: "Gameplays",
    singularTitle: "Gameplay",
  },

  resolution: {
    code: "resolution",
    title: "Resoluções",
    singularTitle: "Resolução",
  },
} satisfies Record<AttributeTypeCode, AttributeType>;
