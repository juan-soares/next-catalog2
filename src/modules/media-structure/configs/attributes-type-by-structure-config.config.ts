import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { StructureCode } from "@/modules/media-structure/types";

export const ATTRIBUTES_TYPE_BY_STRUCTURE_CONFIG = {
  game: ["edition", "gameplay", "universe", "language", "genre", "theme"],
} satisfies Record<StructureCode, AttributeTypeCode[]>;
