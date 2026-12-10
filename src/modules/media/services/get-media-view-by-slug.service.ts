import "server-only";

import { ServiceResponse } from "@/shared/types";
import type { MediaView } from "@/modules/media/types/media-view";
import { mediaRepository } from "@/modules/media/repository";
import { getFranchiseAncestorsView } from "@/modules/franchise/services";
import { mapMediaPopulatedDocToMediaView } from "@/modules/media/mappers";

export async function getMediaViewBySlug(
  slug: string,
): Promise<ServiceResponse<MediaView>> {
  const doc = await mediaRepository.findOne({ filters: { slug } });

  if (!doc) {
    return {
      ok: false,
      message: "Mídia não encontrada.",
    };
  }

  const response = await getFranchiseAncestorsView(
    doc.mostRecentFranchiseId.id,
  );

  if (!response.ok) {
    return {
      ok: false,
      message: response.message,
    };
  }

  const subs = response.data;

  return {
    ok: true,
    data: mapMediaPopulatedDocToMediaView(doc, subs),
  };
}
