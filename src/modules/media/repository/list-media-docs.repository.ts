import "server-only";

import type { FindMediaDoc, MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function listMediaDocs({
  filters = {},
  sortBy = { title: 1 },
}: FindMediaDoc): Promise<MediaDoc[]> {
  await connectToMongoDB();

  return MediaModel.find(filters).sort(sortBy).lean();
}
