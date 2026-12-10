import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { FranchiseView } from "@/modules/franchise/types";
import { franchiseRepository } from "@/modules/franchise/repository";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";

export async function getFranchiseAncestorsView(
  id: string,
): Promise<ServiceResponse<FranchiseView[]>> {
  const docs = await franchiseRepository.findAncestors(id);

  return {
    ok: true,
    data: docs.map(mapFranchiseDocToFranchiseView),
  };
}
