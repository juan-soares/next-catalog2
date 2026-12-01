"use server";

import { getMediaViewById } from "@/modules/media/services";

export async function includeMediaImage(
  mediaId: string,
  file: File,
): Promise<string | null> {
  try {
    const media = await getMediaViewById(mediaId);

    return media?.url;
  } catch (error) {
    console.error("Erro ao salvar uma imagem:", error);
    return null;
  }
}
