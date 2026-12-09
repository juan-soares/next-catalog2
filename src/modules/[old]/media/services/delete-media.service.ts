"use server";

import type { MediaCategoryCode } from "@/modules/[old]/media-category/types";
import { mediaRepository } from "@/modules/[old]/media/repository";

export async function deleteMedia(
  id: string,
): Promise<MediaCategoryCode | null> {
  try {
    const deletedMedia = await mediaRepository.deleteOne(id);

    return deletedMedia.categoryCode;
  } catch (error) {
    console.error("Erro ao remover a mídia:", error);
    return null;
  }
}
