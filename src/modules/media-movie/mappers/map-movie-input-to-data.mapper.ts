import type { MovieData, MovieInput } from "@/modules/media-movie/types";

import { mapMediaBaseInputToData } from "@/modules/media-base/mappers";

type Props = {
  input: MovieInput;
  identifiers: Pick<
    MovieData,
    "slug" | "releaseDate" | "releaseYear" | "url" | "cover"
  >;
};

export function mapMovieInputToMovieData({
  input,
  identifiers,
}: Props): MovieData {
  return {
    ...mapMediaBaseInputToData({ input, identifiers }),
    structure: "movie",
    category: input.category,
  };
}
