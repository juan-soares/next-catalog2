import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { MediaDetails } from "@/modules/media/types";

import { mediaRepository } from "@/modules/media/repository";
import { mapMediaPopulatedToDetails } from "@/modules/media/mappers";

export async function getMediaDetailsByUrl(
  url: string,
): Promise<ServiceResponse<MediaDetails>> {
  try {
    const doc = await mediaRepository.findOne({ filters: { url } });

    if (!doc) {
      return {
        ok: false,
        message: "Mídia não encontrada.",
      };
    }

    return {
      ok: true,
      data: mapMediaPopulatedToDetails(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [getMediaDetailsByUrl]: ", error);

    return {
      ok: false,
      message: "Não foi possível consultar a midia.",
    };
  }
}
