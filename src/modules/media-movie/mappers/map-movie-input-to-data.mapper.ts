import type { MovieData, MovieInput } from "@/modules/media-movie/types";

import { mapMediaBaseInputToData } from "@/modules/media-base/mappers";
import { Types } from "mongoose";

type Props = {
  input: MovieInput;
  identifiers: Pick<
    MovieData,
    "slug" | "releaseDate" | "releaseYear" | "url" | "cover" | "trailer"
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

    resolutionIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
  };
}
