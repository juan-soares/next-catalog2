import "server-only";

import type { MediaData, MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function createMedia(data: MediaData): Promise<MediaDoc | null> {
  await connectToMongoDB();

  const Model = MediaModel[data.structure];

  return Model.create(data);
}
