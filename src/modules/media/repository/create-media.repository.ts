"use server";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import type { MediaView } from "@/modules/media/types";

export async function createMedia(data: MediaData): Promise<MediaView | null> {
  await connectToMongoDB();

  const newMediaDoc = await MediaModel.create(data);

  return null;
}
