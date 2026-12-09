"use server";

import type { ServiceResponse } from "@/shared/types";
import type { Asset } from "@/modules/assets/types";
import { mediaRepository } from "@/modules/[old]/media/repository";
import type { MediaView } from "@/modules/[old]/media/types";

export async function addMediaGalleryItem(
  mediaId: string,
  image: Asset,
): Promise<ServiceResponse<MediaView["url"]>> {
  const media = await mediaRepository.pushToGallery(mediaId, image);

  if (!media) {
    return {
      ok: false,
      message: "A mídia não foi encontrada.",
    };
  }

  return {
    ok: true,
    data: media.url,
  };
}
