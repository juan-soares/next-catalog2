import "server-only";

import type { CategoryKey } from "@/modules/category/types";
import type { ServiceResponse } from "@/shared/types";
import type { MediaListItem } from "@/modules/media/types";
import { mediaRepository } from "@/modules/media/repository";
import { mapMediaDocToListItem } from "@/modules/media/mappers";

export async function getMediaListByCategory(
  category: CategoryKey,
): Promise<ServiceResponse<MediaListItem[]>> {
  try {
    const docs = await mediaRepository.list({ filters: { category } });

    return {
      ok: true,
      data: docs.map(mapMediaDocToListItem),
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediaListByCategory]: ", error);

    return {
      ok: false,
      message: "Não foi possível listar mídias por categoria.",
    };
  }
}
