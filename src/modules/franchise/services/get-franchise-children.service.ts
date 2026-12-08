import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { FranchiseView } from "@/modules/franchise/types";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { franchiseRepository } from "@/modules/franchise/repository";
import { Types } from "mongoose";

export async function getFranchiseChildren(
  parentFranchiseId: string,
): Promise<ServiceResponse<FranchiseView[]>> {
  try {
    const docs = await franchiseRepository.find({
      filters: { parentFranchiseId: new Types.ObjectId(parentFranchiseId) },
    });

    return {
      ok: true,
      data: docs.map(mapFranchiseDocToFranchiseView),
    };
  } catch (error) {
    console.error("Erro inesperado em [getFranchiseChildren]:", error);

    return {
      ok: false,
      message:
        "Não foi possível consultar os filhos da franquia. Tente novamente.",
    };
  }
}
