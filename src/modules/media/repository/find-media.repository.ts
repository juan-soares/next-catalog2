import "server-only";
import type {
  FindMediaDocProps,
  MediaDocPopulated,
} from "@/modules/media/types/media-doc";
import { MediaModel } from "@/modules/media/models";

export async function findMedia({
  filters = {},
}: FindMediaDocProps): Promise<MediaDocPopulated | null> {
  return MediaModel.findOne(filters)
    .populate("attributes.languageIds")
    .populate("attributes.universeIds")
    .populate("attributes.genreIds")
    .populate("attributes.themeIds")
    .populate("mostRecentFranchiseId");
}
