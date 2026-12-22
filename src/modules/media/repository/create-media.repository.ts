import "server-only";

import type { MediaData, MediaPopulatedDoc } from "@/modules/media/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function createMedia(data: MediaData): Promise<MediaPopulatedDoc> {
  await connectToMongoDB();

  const doc = await MediaModel.create(data);

  return doc.populate<MediaPopulatedDoc>({ path: "languageIds" });
}
