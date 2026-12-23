import { ComponentType } from "react";

import type { AttributeTypeCode } from "@/modules/attribute/types";
import type { CategoryKey } from "@/modules/media-category/types";

export type StructureConfig = {
  categories: CategoryKey[];
  filters: AttributeTypeCode[];

  createForm: ComponentType<{ category: CategoryKey }>;
};
