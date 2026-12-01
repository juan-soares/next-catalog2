"use server";

import type { MediaView } from "@/modules/media/types";
import { mediaRepository } from "@/modules/media/repository";

export async function getMediaViewById(id: string): Promise<MediaView | null> {
  try {
    return await mediaRepository.findOne({ fields: { id } });
  } catch (error) {
    console.error("Erro ao buscar Mídia por ID:", error);
    return null;
  }
}
