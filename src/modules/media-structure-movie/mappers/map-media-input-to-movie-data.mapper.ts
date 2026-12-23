import type { CreateMediaInput, MediaData } from "@/modules/media/types";
import type { MovieMediaData } from "@/modules/media-structure/movie/types";

export function mapMediaInputToMovieData(
  input: CreateMediaInput,
  baseData: Pick<
    MediaData,
    | "url"
    | "title"
    | "translatedTitle"
    | "release"
    | "synopsis"
    | "cover"
    | "category"
  >,
): MovieMediaData {
  return {};
}
