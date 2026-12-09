"use server";

import type { ServiceResponse } from "@/shared/types";
import type { MediaView } from "@/modules/[old]/media/types";
import { storageAsset } from "@/modules/assets/services";
import {
  addMediaGalleryItem,
  getMediaViewById,
} from "@/modules/[old]/media/services";

export async function includeMediaImage(
  mediaId: string,
  file: File,
): Promise<ServiceResponse<MediaView["url"]>> {
  const mediaResponse = await getMediaViewById(mediaId);

  if (!mediaResponse.ok) {
    return {
      ok: false,
      message: mediaResponse.message,
    };
  }

  const newAssetResponse = await storageAsset({
    file,
    identifier: "medias",
    parentSlug: mediaResponse.data.slug,
    fileName: `gallery-${mediaResponse.data.gallery.length + 1}`,
  });

  if (!newAssetResponse.ok) {
    return {
      ok: false,
      message: newAssetResponse.message,
    };
  }

  const mediaUrlResponse = await addMediaGalleryItem(
    mediaId,
    newAssetResponse.data,
  );

  if (!mediaUrlResponse.ok) {
    return {
      ok: false,
      message: mediaUrlResponse.message,
    };
  }

  return {
    ok: true,
    data: mediaUrlResponse.data,
  };
}
