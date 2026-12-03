import "server-only";

import { findMedia } from "@/modules/media/repository/find-media.repository";
import { deleteMedia } from "@/modules/media/repository/delete-media.repository";
import { pushAssetToMediaGallery } from "@/modules/media/repository/push-to-gallery.repository";
import { findMedias } from "@/modules/media/repository/find-medias.repository";
import { createMedia } from "@/modules/media/repository/create-media.repository";

export const mediaRepository = {
  findOne: findMedia,
  find: findMedias,

  createOne: createMedia,
  deleteOne: deleteMedia,

  pushToGallery: pushAssetToMediaGallery,
};
