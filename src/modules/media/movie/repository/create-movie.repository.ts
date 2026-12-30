import type { MovieData, MovieDoc } from "@/modules/media/movie";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MovieModel } from "@/modules/media/movie/server";

export async function createMovie(data: MovieData): Promise<MovieDoc | null> {
  await connectToMongoDB();

  return MovieModel.create(data);
}
