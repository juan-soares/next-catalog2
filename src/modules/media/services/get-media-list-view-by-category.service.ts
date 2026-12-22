import "server-only";

import type { CategoryKey } from "@/modules/media-category/types";
import type { ServiceResponse } from "@/shared/types";
import type { MediaView } from "@/modules/media/types";

import { mediaRepository } from "@/modules/media/repository";
import { mapMediaDocToMediaView } from "@/modules/media/mappers";

export async function getMediaListViewByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<MediaView[]>> {
  try {
    const docs = await mediaRepository.findList({ filters: { category } });

    return {
      ok: true,
      data: docs.map(mapMediaDocToMediaView),
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediasViewByCategory]:", error);

    return {
      ok: false,
      message: "Erro inesperado ao consultar midias.",
    };
  }
}
