import "server-only";

import type { MediaDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function deleteMedia(id: string): Promise<MediaDoc | null> {
  await connectToMongoDB();

  return MediaModel.findByIdAndDelete(id);
}
