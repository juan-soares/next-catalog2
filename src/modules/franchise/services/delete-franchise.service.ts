import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { FranchiseView } from "@/modules/franchise/types";
import { franchiseRepository } from "@/modules/franchise/repository";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { deleteAssetDirectory } from "@/modules/assets/services";

export async function deleteFranchise(
  id: string,
): Promise<ServiceResponse<FranchiseView>> {
  const deletedDoc = await franchiseRepository.deleteOne(id);

  if (!deletedDoc) {
    return {
      ok: false,
      message: "Não foi possível deletar a franquia. Tente novamente.",
    };
  }

  const response = await deleteAssetDirectory({
    identifier: "franchises",
    parentSlug: deletedDoc.slug,
  });

  if (!response.ok) {
    return {
      ok: false,
      message:
        "Não foi possível excluir a franquia devido um erro ao remover a imagem. Tente novamente.",
    };
  }

  return {
    ok: true,
    data: mapFranchiseDocToFranchiseView(deletedDoc),
  };
}
