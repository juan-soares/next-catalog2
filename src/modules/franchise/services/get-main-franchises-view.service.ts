import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { FranchiseView } from "@/modules/franchise/types";
import { franchiseRepository } from "@/modules/franchise/repository";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";

export async function getMainFranchisesView(
  q?: string,
): Promise<ServiceResponse<FranchiseView[]>> {
  try {
    const docs = await franchiseRepository.find({
      filters: { parentFranchiseId: null },
    });

    return {
      ok: true,
      data: docs.map(mapFranchiseDocToFranchiseView),
    };
  } catch (error) {
    console.error("Erro inesperado em [getMainFranchisesView]:", error);

    return {
      ok: false,
      message:
        "Não foi possível consultar a lista de franquias principais. Tente novamente.",
    };
  }
}
