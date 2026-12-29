import type { MediaData, MediaInput } from "@/modules/media/types";

import { mapMovieInputToMovieData } from "@/modules/media-movie/mappers";

type Props = {
  input: MediaInput;
  identifiers: Pick<
    MediaData,
    "slug" | "releaseDate" | "releaseYear" | "url" | "cover" | "trailer"
  >;
};

export function mapMediaInputToData({ input, identifiers }: Props): MediaData {
  switch (input.structure) {
    case "movie":
      return mapMovieInputToMovieData({ input, identifiers });
  }
}
