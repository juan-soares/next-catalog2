import type { ServiceResponse } from "@/shared/types";
import type { CoreMediaSummaryView } from "@/modules/media/core";
import type { CategoryKey } from "@/modules/category";
import { mapMovieDocToSummaryView } from "@/modules/media/movie/mappers";
import { movieRepository } from "@/modules/media/movie/repository";

export async function getMoviesSummaryViewByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<CoreMediaSummaryView[]>> {
  try {
    const docs = await movieRepository.list({ filters: { category } });

    return {
      ok: true,
      data: docs.map(mapMovieDocToSummaryView),
    };
  } catch (error) {
    console.error(
      "Erro inesperado em [getMoviesSummaryViewByCategory]: ",
      error,
    );

    return {
      ok: false,
      message: "Não foi possível consultar filmes.",
    };
  }
}
