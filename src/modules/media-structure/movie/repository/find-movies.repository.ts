import "server-only";

import type {
  FindMovieDocProps,
  MoviePopulatedDoc,
} from "@/modules/media-structure/movie/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MovieModel } from "@/modules/media-structure/movie/models";

export async function findMovies({
  filters,
}: FindMovieDocProps): Promise<MoviePopulatedDoc[]> {
  await connectToMongoDB();

  return MovieModel.find(filters).lean<MoviePopulatedDoc[]>();
}
