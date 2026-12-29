import type { AttributeData } from "@/modules/attribute/types";
import type { MediaBasePopulated } from "@/modules/media-base/types";
import type { MovieDoc } from "@/modules/media-movie/types";

export type MoviePopulated = MediaBasePopulated &
  Omit<MovieDoc, "resolutionIds"> & {
    resolutionIds: AttributeData[];
  };
