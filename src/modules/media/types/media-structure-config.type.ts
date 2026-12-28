import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaStructureKey } from "./media-structure-key.type";

export type MediaStructureConfig = {
  categories: CategoryKey[];
  filters: AttributeTypeCode[];
  populate: string[];

  fields: React.ComponentType<{
    category: CategoryKey;
    structure: MediaStructureKey;
  }>;
};
