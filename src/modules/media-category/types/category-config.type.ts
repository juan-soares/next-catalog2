import type { CategoryKey } from "@/modules/media-category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type CategoryConfig = {
  key: CategoryKey;
  url: string;

  structure: StructureKey;

  singularTitle: string;
  pluralTitle: string;
};
