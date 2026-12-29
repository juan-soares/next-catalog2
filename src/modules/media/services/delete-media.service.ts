import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { MediaListItem } from "@/modules/media/types";

import { mapMediaDocToListItem } from "@/modules/media/mappers";
import { mediaRepository } from "@/modules/media/repository";
import { deleteAssetDirectory } from "@/modules/assets/services";

export async function deleteMediaService(
  id: string,
): Promise<ServiceResponse<MediaListItem>> {
  try {
    const doc = await mediaRepository.deleteOne(id);

    if (!doc) {
      return {
        ok: false,
        message: "Não foi possível remover devido a um erro no banco de dados.",
      };
    }

    const coverResponse = await deleteAssetDirectory({
      identifier: "medias",
      parentSlug: doc.slug,
    });

    if (!coverResponse.ok) {
      return {
        ok: false,
        message: coverResponse.message,
      };
    }

    return {
      ok: true,
      data: mapMediaDocToListItem(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em []: ", error);

    return {
      ok: false,
      message: "Não foi possível deletar.",
    };
  }
}
