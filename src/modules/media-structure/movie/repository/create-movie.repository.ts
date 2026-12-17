import "server-only";

import type {
  MovieData,
  MoviePopulatedDoc,
} from "@/modules/media-structure/movie/types";

import { MovieModel } from "@/modules/media-structure/movie/models";

export async function createMovie(
  data: MovieData,
): Promise<MoviePopulatedDoc | null> {
  return MovieModel.create(data);
}
