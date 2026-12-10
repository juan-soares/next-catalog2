import "server-only";

import { deleteMedia } from "@/modules/[old]/media/repository/delete-media.repository";
import { pushAssetToMediaGallery } from "@/modules/[old]/media/repository/push-to-gallery.repository";

import { createMedia } from "@/modules/[old]/media/repository/create-media.repository";

export const mediaRepository = {
  createOne: createMedia,
  deleteOne: deleteMedia,

  pushToGallery: pushAssetToMediaGallery,
};
