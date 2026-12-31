import type { FindMovieDocProps, MovieDoc } from "@/modules/media/movie";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MovieModel } from "@/modules/media/movie/server";

export async function listMovies({
  filters = {},
}: FindMovieDocProps): Promise<MovieDoc[]> {
  await connectToMongoDB();

  return MovieModel.find(filters).lean();
}
