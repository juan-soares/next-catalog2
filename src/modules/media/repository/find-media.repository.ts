import "server-only";

import type { FindMediaDocProps, MediaPopulated } from "@/modules/media/types";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaBaseModel } from "@/modules/media-base/models";

export async function findMedia({
  filters = {},
}: FindMediaDocProps): Promise<MediaPopulated | null> {
  await connectToMongoDB();

  return MediaBaseModel.findOne(filters)
    .populate("languageIds")
    .populate("universeIds")
    .populate("genreIds")
    .populate("themeIds")
    .populate({
      path: "mostRecentFranchiseId",
      populate: {
        path: "parentFranchiseId",
      },
    })
    .lean<MediaPopulated>();
}
