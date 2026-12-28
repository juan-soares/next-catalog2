import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { CategoryKey } from "@/modules/category/types";

export type StructureConfig = {
  categories: CategoryKey[];
  filters: AttributeTypeCode[];
  populate: string[];
};
