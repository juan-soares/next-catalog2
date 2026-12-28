import type {
  MediaStructureConfig,
  MediaStructureKey,
} from "@/modules/media/types";
import { MOVIE_CONFIG } from "@/modules/media-movie/configs";

export const MEDIA_STRUCTURES_CONFIG = {
  movie: MOVIE_CONFIG,
} satisfies Record<MediaStructureKey, MediaStructureConfig>;
