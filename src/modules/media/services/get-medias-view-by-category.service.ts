import "server-only";

import { ServiceResponse } from "@/shared/types";
import type { MediaView } from "@/modules/media/types/media-view";
import { mediaRepository } from "@/modules/media/repository";
import { getFranchiseAncestorsView } from "@/modules/franchise/services";
import { mapMediaPopulatedDocToMediaView } from "@/modules/media/mappers";
import { CategoryCode } from "@/modules/media/modules/category/types";

export async function getMediasViewByCategory(
  category: CategoryCode,
): Promise<ServiceResponse<MediaView[]>> {
  const docs = await mediaRepository.find({ filters: { category } });

  const responses = await Promise.all(
    docs.map((doc) => getFranchiseAncestorsView(doc.mostRecentFranchiseId.id)),
  );

  const failedResponse = responses.find((response) => !response.ok);

  if (failedResponse && !failedResponse.ok) {
    return {
      ok: false,
      message: failedResponse.message,
    };
  }

  const data = docs.map((doc, index) => {
    const response = responses[index];

    if (!response.ok) {
      throw new Error("Estado inesperado na resolução das franquias.");
    }

    return mapMediaPopulatedDocToMediaView(doc, response.data);
  });

  return {
    ok: true,
    data,
  };
}
