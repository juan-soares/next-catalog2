import "server-only";

import type { FindMediaDocProps, MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function findMediaList({
  filters = {},
  sortBy = { title: 1 },
}: FindMediaDocProps): Promise<MediaDoc[]> {
  await connectToMongoDB();

  return MediaModel.find(filters).sort(sortBy).lean<MediaDoc[]>();
}
