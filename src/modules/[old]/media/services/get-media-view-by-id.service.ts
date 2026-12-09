"use server";

import type { ServiceResponse } from "@/shared/types";
import type { MediaView } from "@/modules/[old]/media/types";
import { mediaRepository } from "@/modules/[old]/media/repository";

export async function getMediaViewById(
  id: string,
): Promise<ServiceResponse<MediaView>> {
  const media = await mediaRepository.findOne({ fields: { id } });

  if (!media) {
    return {
      ok: false,
      message: "A mídia pesquisada não foi encontrada.",
    };
  }

  return {
    ok: true,
    data: media,
  };
}
