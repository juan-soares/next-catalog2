import { createMedia } from "./create-media.repository";
import { listMediaDocs } from "./list-media-docs.repository";

export const mediaRepository = {
  list: listMediaDocs,

  createOne: createMedia,
};
