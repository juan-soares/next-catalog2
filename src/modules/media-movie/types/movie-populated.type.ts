import type { MediaBasePopulated } from "@/modules/media-base/types";
import type { MovieDoc } from "@/modules/media-movie/types";

export type MoviePopulated = MediaBasePopulated & MovieDoc;
