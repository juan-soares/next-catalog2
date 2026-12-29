import type { AttributeDoc } from "@/modules/attribute/types";
import type { MediaBaseData } from "@/modules/media-base/types";
import type { MovieCategoryKey } from "@/modules/media-movie/types";
import type { MediaStructureKey } from "@/modules/media/types";

export type MovieData = MediaBaseData & {
  structure: Extract<MediaStructureKey, "movie">;
  category: MovieCategoryKey;
  resolutionIds: AttributeDoc["_id"][];
};
