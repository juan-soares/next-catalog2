import type { MediaCategoriesStructureCode } from "@/modules/media-category-structure/types";

export type MediaCategoryInfo = {
  url: string;
  label: string;
  structure: MediaCategoriesStructureCode;
};
