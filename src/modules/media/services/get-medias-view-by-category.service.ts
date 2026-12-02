"use server";

import type { MediaCategoryCode } from "@/modules/media-category/types";
import type { MediaView } from "@/modules/media/types";
import { mediaRepository } from "@/modules/media/repository";

export async function getMediasViewByCategory(
  category: MediaCategoryCode,
): Promise<MediaView[]> {
  return mediaRepository.find({ fields: { category: category } });
}
