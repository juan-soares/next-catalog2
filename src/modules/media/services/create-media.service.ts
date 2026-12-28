import "server-only";

import type { MediaData, MediaListItem } from "@/modules/media/types";
import type { ServiceResponse } from "@/shared/types";

import { mediaRepository } from "@/modules/media/repository";
import { mapMediaDocToListItem } from "@/modules/media/mappers";

export async function createMediaService(
  data: MediaData,
): Promise<ServiceResponse<MediaListItem>> {
  try {
    const doc = await mediaRepository.createOne(data);

    if (!doc) {
      return {
        ok: false,
        message: "Erro no banco de dados ao criar a mídia.",
      };
    }

    return {
      ok: true,
      data: mapMediaDocToListItem(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [createMediaService]: ", error);

    return {
      ok: false,
      message: "Erro ao criar mídia.",
    };
  }
}
