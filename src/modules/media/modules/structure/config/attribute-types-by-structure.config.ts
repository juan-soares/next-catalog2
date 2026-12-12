import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { StructureCode } from "@/modules/media/modules/structure/types";

export const ATTRIBUTE_TYPES_BY_STRUCTURE = {
  game: ["language"],
} satisfies Record<StructureCode, AttributeTypeCode[]>;
