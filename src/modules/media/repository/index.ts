import "server-only";

import { findMedia } from "@/modules/media/repository/find-media.repository";
import { deleteMedia } from "@/modules/media/repository/delete-media.repository";
import { pushAssetToMediaGallery } from "@/modules/media/repository/push-to-gallery.repository";
import { findMedias } from "@/modules/media/repository/find-medias.repository";

export const mediaRepository = {
  findOne: findMedia,
  find: findMedias,
  deleteOne: deleteMedia,

  pushToGallery: pushAssetToMediaGallery,
};
