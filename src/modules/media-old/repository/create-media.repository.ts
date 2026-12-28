import "server-only";

import type { MediaData, MediaPopulatedDoc } from "@/modules/media-old/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media-old/models";
import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";

export async function createMedia(data: MediaData): Promise<MediaPopulatedDoc> {
  await connectToMongoDB();

  const doc = await MediaModel.create(data);

  return doc.populate(STRUCTURES_CONFIG[doc.structure].populate);
}
