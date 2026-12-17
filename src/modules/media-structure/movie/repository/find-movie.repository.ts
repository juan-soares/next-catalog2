import "server-only";

import type {
  FindMovieDocProps,
  MoviePopulatedDoc,
} from "@/modules/media-structure/movie/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MovieModel } from "@/modules/media-structure/movie/models";

export async function findMovie({
  filters,
}: FindMovieDocProps): Promise<MoviePopulatedDoc | null> {
  await connectToMongoDB();
  console.log(
    await MovieModel.findOne({ slug: "asas-b789f" }).lean<MoviePopulatedDoc>(),
  );

  return MovieModel.findOne(filters).lean<MoviePopulatedDoc>();
}
