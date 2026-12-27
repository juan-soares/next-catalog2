import "server-only";

import type { FindMediaDoc, MediaDoc } from "@/modules/media/types";

import { MediaModel } from "@/modules/media/models";

export async function listMediaDocs({
  filters = {},
}: FindMediaDoc): Promise<MediaDoc[]> {
  return MediaModel.find(filters).lean();
}
