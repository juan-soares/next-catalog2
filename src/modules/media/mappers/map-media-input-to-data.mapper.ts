import type { MediaData, MediaInput } from "@/modules/media/types";

import { mapMovieInputToMovieData } from "@/modules/media-movie/mappers";

type Props = {
  input: MediaInput;
  identifiers: Pick<MediaData, "releaseDate" | "releaseYear" | "url" | "cover">;
};

export function mapMediaInputToData({ input, identifiers }: Props): MediaData {
  switch (input.structure) {
    case "movie":
      return mapMovieInputToMovieData({ input, identifiers });

    default: {
      const exhaustiveCheck: never = input;
      throw new Error(`Estrutura de mídia não suportada.`);
    }
  }
}
