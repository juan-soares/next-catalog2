"use server";

import type { MediaView } from "@/modules/media/types";
import { mediaRepository } from "@/modules/media/repository";

export async function getMediaViewById(id: string): Promise<MediaView | null> {
  return mediaRepository.findOne({ fields: { id } });
}
