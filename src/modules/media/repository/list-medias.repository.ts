import "server-only";

import type { FindMediaDocProps, MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaBaseModel } from "@/modules/media-base/models";

export async function listMedias({
  filters = {},
  sortBy = { title: 1 },
}: FindMediaDocProps): Promise<MediaDoc[]> {
  await connectToMongoDB();

  return MediaBaseModel.find(filters).sort(sortBy).lean<MediaDoc[]>();
}
