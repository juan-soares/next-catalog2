import type { StructureKey } from "@/modules/media-structure/types";

export type Category = {
  url: string;
  structure: StructureKey;
  singularTitle: string;
  pluralTitle: string;
};
