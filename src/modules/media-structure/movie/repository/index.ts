import "server-only";
import { createMovie } from "./create-movie.repository";
import { findMovies } from "./find-movies.repository";
import { findMovie } from "./find-movie.repository";

export const movieRepository = {
  createOne: createMovie,

  findOne: findMovie,
  findMany: findMovies,
};
