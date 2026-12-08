import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { FranchiseView } from "@/modules/franchise/types";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { franchiseRepository } from "@/modules/franchise/repository";

export async function getFranchiseBySlug(
  slug: string,
): Promise<ServiceResponse<FranchiseView>> {
  try {
    const doc = await franchiseRepository.findOne({ filters: { slug } });

    if (!doc) {
      return {
        ok: false,
        message: "Franquia não encontrada.",
      };
    }

    return {
      ok: true,
      data: mapFranchiseDocToFranchiseView(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [getFranchiseBySlug]:", error);

    return {
      ok: false,
      message:
        "Não foi possível consultar a franquia pelo slug. Tente novamente.",
    };
  }
}
