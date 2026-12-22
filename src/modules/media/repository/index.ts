import { findMediaList } from "./find-media-list.repository";

export const mediaRepository = {
  findList: findMediaList,

  createOne: createMedia,
};
