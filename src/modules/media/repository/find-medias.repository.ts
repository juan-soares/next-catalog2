import "server-only";
import type {
  FindMediaDocProps,
  MediaDoc,
  MediaDocPopulated,
} from "@/modules/media/types/media-doc";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { MediaModel } from "@/modules/media/models";

export async function findMedias({
  filters = {},
}: FindMediaDocProps): Promise<MediaDocPopulated[]> {
  await connectToMongoDB();

  return MediaModel.find(filters)
  .populate("attributes.languageIds")
  .populate("attributes.universeIds")
  .populate("attributes.genreIds")
  .populate("attributes.themeIds")
  .populate("mostRecentFranchiseId")
  .lean<MediaDocPopulated[]>();
}
