import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { StructureCode } from "@/modules/media/modules/structure/types";

export const ATTRIBUTE_TYPES_BY_STRUCTURE = {
  game: [
    "universe",
    "language",
    "edition",
    "genre",
    "gameplay",
    "mode",
    "theme",
  ],
} satisfies Record<StructureCode, AttributeTypeCode[]>;
