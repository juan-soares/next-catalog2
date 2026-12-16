import "server-only";

import { connectToMongoDB } from "@/shared/libs/mongoose";

export async function createMedia(data: MediaData): Promise<PopulatedMediaDoc> {
  await connectToMongoDB();
}
