import { createMedia } from "./create-media.repository";
import { deleteMedia } from "./delete-media.repository";
import { findMedia } from "./find-media.repository";
import { listMedias } from "./list-medias.repository";

export const mediaRepository = {
  list: listMedias,

  findOne: findMedia,
  createOne: createMedia,
  deleteOne: deleteMedia,
};
