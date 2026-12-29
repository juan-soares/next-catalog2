import "server-only";

import type { MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaBaseModel } from "@/modules/media-base/models";

export async function deleteMedia(id: string): Promise<MediaDoc | null> {
  await connectToMongoDB();

  return MediaBaseModel.findByIdAndDelete(id);
}
