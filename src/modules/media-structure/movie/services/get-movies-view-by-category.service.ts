import "server-only";

import type { CategoryKey } from "@/modules/media-category/types";
import type { ServiceResponse } from "@/shared/types";
import type { MovieView } from "@/modules/media-structure/movie/types";

import { movieRepository } from "@/modules/media-structure/movie/repository";
import { mapMoviePopulatedDocToMovieView } from "@/modules/media-structure/movie/mappers";

export async function getMoviewViewByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<MovieView[]>> {
  try {
    const docs = await movieRepository.findMany({ filters: { category } });

    return {
      ok: true,
      data: docs.map(mapMoviePopulatedDocToMovieView),
    };
  } catch (error) {
    console.error("Erro insperado em [getMoviewViewByCategory]:", error);

    return {
      ok: false,
      message: "Não foi possível consultar a lista de filmes.",
    };
  }
}
