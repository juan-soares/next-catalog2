import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaListItemView } from "@/modules/media-old/types";

import { mapMediaDocToMediaListItem } from "@/modules/media-old/mappers";
import { mediaRepository } from "@/modules/media-old/repository";

export async function getMediaViewListByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<MediaListItemView[]>> {
  try {
    const docs = await mediaRepository.list({ filters: { category } });

    return {
      ok: true,
      data: docs.map(mapMediaDocToMediaListItem),
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediaViewListByCategory]:", error);

    return {
      ok: false,
      message: "Não foi possível consultar a lista de mídias. Tente novamente.",
    };
  }
}
