import type { CategoryCode } from "@/modules/media-category/types";
import type { StructureCode } from "@/modules/media-structure/types";

export type Category = {
  code: CategoryCode;
  singularTitle: string;
  pluralTitle: string;
  url: string;
  slug: string;
  structure: StructureCode;
};
