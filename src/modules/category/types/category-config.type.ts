import type { CategoryKey } from "@/modules/category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type CategoryConfig = {
  key: CategoryKey;
  structure: StructureKey;
  url: string;
  singularTitle: string;
  pluralTitle: string;
};
