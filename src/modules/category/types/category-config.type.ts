import type { CategoryKey } from "@/modules/category/types";
import type { MediaStructureKey } from "@/modules/media/types";

export type CategoryConfig = {
  key: CategoryKey;
  structure: MediaStructureKey;
  url: string;
  singularTitle: string;
  pluralTitle: string;
};
