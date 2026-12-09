import "server-only";

import { findMedia } from "@/modules/[old]/media/repository/find-media.repository";
import { deleteMedia } from "@/modules/[old]/media/repository/delete-media.repository";
import { pushAssetToMediaGallery } from "@/modules/[old]/media/repository/push-to-gallery.repository";
import { findMedias } from "@/modules/[old]/media/repository/find-medias.repository";
import { createMedia } from "@/modules/[old]/media/repository/create-media.repository";

export const mediaRepository = {
  findOne: findMedia,
  find: findMedias,

  createOne: createMedia,
  deleteOne: deleteMedia,

  pushToGallery: pushAssetToMediaGallery,
};
