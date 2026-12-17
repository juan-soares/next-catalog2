import type { CategoryKey } from "@/modules/media-category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type Category = {
  key: CategoryKey;
  structure: StructureKey;
  singularTitle: string;
  pluralTitle: string;
  url: string;
  slug: string;
};
