import {
  Drama,
  GlobeIcon,
  Joystick,
  LanguagesIcon,
  Layers,
  TagsIcon,
  Users,
} from "lucide-react";
import type {
  AttributeType,
  AttributeTypeCode,
} from "@/modules/attribute/types";

export const ATTRIBUTE_TYPES_CONFIG = {
  language: {
    code: "language",
    title: "Idiomas",
    singularTitle: "Idioma",
    Icon: LanguagesIcon,
  },

  universe: {
    code: "universe",
    title: "Universos",
    singularTitle: "Universo",
    Icon: GlobeIcon,
  },

  genre: {
    code: "genre",
    title: "Gêneros",
    singularTitle: "Gênero",
    Icon: Drama,
  },

  theme: {
    code: "theme",
    title: "Temáticas",
    singularTitle: "Temática",
    Icon: TagsIcon,
  },

  edition: {
    code: "edition",
    title: "Edições",
    singularTitle: "Edição",
    Icon: Layers,
  },

  mode: {
    code: "mode",
    title: "Modos",
    singularTitle: "Modo",
    Icon: Users,
  },

  gameplay: {
    code: "gameplay",
    title: "Gameplays",
    singularTitle: "Gameplay",
    Icon: Joystick,
  },
} satisfies Record<AttributeTypeCode, AttributeType>;
