import "server-only";
import type { FranchiseInput, FranchiseView } from "@/modules/franchise/types";
import { ServiceResponse } from "@/shared/types";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { franchiseRepository } from "@/modules/franchise/repository";

export async function createFranchise(
  input: FranchiseInput,
): Promise<ServiceResponse<FranchiseView>> {
  const doc = await franchiseRepository.createOne(input);

  if (!doc) {
    return {
      ok: false,
      message: "Erro ao salvar a franquia. Tente novamente.",
    };
  }

  return {
    ok: true,
    data: mapFranchiseDocToFranchiseView(doc),
  };
}
