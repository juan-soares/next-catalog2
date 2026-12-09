"use server";

import type { MediaCategoryCode } from "@/modules/[old]/media-category/types";
import type { MediaView } from "@/modules/[old]/media/types";
import { mediaRepository } from "@/modules/[old]/media/repository";

export async function getMediasViewByCategory(
  category: MediaCategoryCode,
): Promise<MediaView[]> {
  return mediaRepository.find({ fields: { category: category } });
}
