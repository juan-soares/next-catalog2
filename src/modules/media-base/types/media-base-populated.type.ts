import type { AttributeDoc } from "@/modules/attribute/types";
import type { MediaBaseDoc } from "@/modules/media-base/types";
import type { FranchisePopulatedDoc } from "@/modules/franchise/types";

export type MediaBasePopulated = Omit<
  MediaBaseDoc,
  | "languageIds"
  | "universeIds"
  | "genreIds"
  | "themeIds"
  | "mostRecentFranchiseId"
> & {
  languageIds: AttributeDoc[];
  universeIds: AttributeDoc[];
  genreIds: AttributeDoc[];
  themeIds: AttributeDoc[];

  mostRecentFranchiseId: FranchisePopulatedDoc | null;
};
