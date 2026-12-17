import "server-only";
import { createMovie } from "./create-movie.repository";

export const movieRepository = {
  createOne: createMovie,
};
