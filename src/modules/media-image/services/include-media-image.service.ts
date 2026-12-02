"use server";

import { getMediaViewById } from "@/modules/media/services";

export async function includeMediaImage(
  mediaId: string,
  file: File,
  imageNumber: number,
): Promise<string | null> {
  const media = await getMediaViewById(mediaId);

  if (!media) {
    return null;
  }

  return media.url;
}
