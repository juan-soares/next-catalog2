import "server-only";

import type { MediaPopulatedDoc } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";

export async function findMedias({
  filters: {},
}): Promise<MediaPopulatedDoc[]> {
  await connectToMongoDB();

  return [];
}
