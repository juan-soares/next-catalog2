import "server-only";

import { ServiceResponse } from "@/shared/types";
import { CategoryCode } from "@/modules/media/modules/category/types";
import type { MediaView } from "@/modules/media/types/media-view";
import { mediaRepository } from "@/modules/media/repository";

export async function getMediaViewByCategory(
  category: CategoryCode,
): Promise<ServiceResponse<MediaView[]>> {
  const doc = await mediaRepository.findOne({ filters: { category } });

  if (!doc) {
    return {
      ok: false,
      message: "Mídia não encontrada.",
    };
  }

  const subs = await getFranchiseFamily(
    doc.mostRecentFranchiseId._id.toString(),
  );

  return {
    ok: true,
    data: [],
  };
}
