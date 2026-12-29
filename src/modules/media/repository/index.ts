import { createMedia } from "./create-media.repository";
import { deleteMedia } from "./delete-media.repository";
import { listMedias } from "./list-medias.repository";

export const mediaRepository = {
  list: listMedias,

  createOne: createMedia,
  deleteOne: deleteMedia,
};
