import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { MovieView } from "@/modules/media-structure/movie/types";

import { mapMoviePopulatedDocToMovieView } from "@/modules/media-structure/movie/mappers";
import { movieRepository } from "@/modules/media-structure/movie/repository";

export async function getMovieViewBySlug(
  slug: string,
): Promise<ServiceResponse<MovieView>> {
  try {
    const doc = await movieRepository.findOne({ filters: { slug } });

    if (!doc) {
      return {
        ok: false,
        message: "Filme não encontrado.",
      };
    }

    return {
      ok: true,
      data: mapMoviePopulatedDocToMovieView(doc),
    };
  } catch (error) {
    console.error("Erro em [getMovieViewBySlug]:", error);

    return {
      ok: false,
      message: "Erro inesperado ao consultar mídia.",
    };
  }
}
