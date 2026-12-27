import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaListItemView } from "@/modules/media/types";

import { mapMediaDocToMediaListItem } from "@/modules/media/mappers";
import { mediaRepository } from "@/modules/media/repository";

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
