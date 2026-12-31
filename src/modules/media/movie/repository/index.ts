import { createMovie } from "./create-movie.repository";
import { listMovies } from "./list-movies.repository";

export const movieRepository = {
  list: listMovies,
  createOne: createMovie,
};
