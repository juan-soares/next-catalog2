import type { MediaBaseData } from "@/modules/media-base/types";
import type { CategoryKey } from "@/modules/media-category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type MovieMediaData = MediaBaseData & {
  category: Extract<CategoryKey, "live-action-movie">;
  structure: Extract<StructureKey, "movie">;
};
