"use server";

import { Types } from "mongoose";
import type { Asset, AssetDoc } from "@/modules/assets/types";
import type { MediaView } from "@/modules/[old]/media/types";
import { connectToMongoDB } from "@/shared/libs/mongoose/connect-to-mongo-db";

export async function pushAssetToMediaGallery(
  mediaId: string,
  image: Asset,
): Promise<MediaView | null> {
  if (!Types.ObjectId.isValid(mediaId)) {
    return null;
  }
  await connectToMongoDB();

  const updatedMedia = await MediaModel.findOneAndUpdate(
    { _id: mediaId },
    { $push: { gallery: image } },
    { new: true, projection: { gallery: { $slice: -1 } } },
  ).lean();

  const pushedItem: AssetDoc | undefined = updatedMedia?.gallery?.[0];

  if (!pushedItem) {
    return null;
  }

  return updatedMedia;
}
