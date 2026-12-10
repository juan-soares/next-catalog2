import { findMedia } from "./find-media.repository";
import { findMedias } from "./find-medias.repository";

export const mediaRepository = {
  findOne: findMedia,
  find: findMedias,
};
