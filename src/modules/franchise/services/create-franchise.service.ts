import "server-only";
import type {
  FranchiseData,
  FranchiseInput,
  FranchiseView,
} from "@/modules/franchise/types";
import { ServiceResponse } from "@/shared/types";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { franchiseRepository } from "@/modules/franchise/repository";
import { storageAsset } from "@/modules/assets/services";
import { generateCustomSlug } from "@/shared/utils";

export async function createFranchise(
  input: FranchiseInput,
): Promise<ServiceResponse<FranchiseView>> {
  const slug = generateCustomSlug(input.title);
  const url = `/franquias/${slug}`;

  const assetResponse = await storageAsset({
    file: input.logo,
    identifier: "franchises",
    parentSlug: slug,
    fileName: "logo",
  });

  if (!assetResponse.ok) {
    return {
      ok: false,
      message: assetResponse.message,
    };
  }

  const data: FranchiseData = {
    title: input.title,
    slug,
    url,
    logo: assetResponse.data,
    parentFranchiseId: input.parentFranchiseId || null,
  };
  const doc = await franchiseRepository.createOne(data);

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
