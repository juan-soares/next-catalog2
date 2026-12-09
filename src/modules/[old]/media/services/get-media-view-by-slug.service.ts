"use server";

import type { MediaView } from "@/modules/[old]/media/types";
import { mediaRepository } from "@/modules/[old]/media/repository";

export async function getMediaViewBySlug(
  slug: string,
): Promise<MediaView | null> {
  try {
    return await mediaRepository.findOne({ fields: { slug } });
  } catch (error) {
    console.error("Erro ao consultar mídia:", error);

    return null;
  }
}
