import type { CategoryKey } from "@/modules/category";
import type { MediaStructureKey } from "@/modules/media/core";

export type CategoryConfig = {
  key: CategoryKey;
  structure: MediaStructureKey;
  url: string;
  singularTitle: string;
  pluralTitle: string;
};
