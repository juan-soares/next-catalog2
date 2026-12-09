import type { AttributeDoc } from "@/modules/attribute/types";
import type { MediaDocBase } from "./media-doc-base.type";
import type { FranchisePopulatedDoc } from "@/modules/franchise/types";

export type MediaDocPopulatedBase = Omit<
  MediaDocBase,
  "attributes" | "mostRecentFranchiseId"
> & {
  attributes: {
    languageIds: AttributeDoc[];
    universeIds: AttributeDoc[];
    genreIds: AttributeDoc[];
    themeIds: AttributeDoc[];
  };

  mostRecentFranchiseId: FranchisePopulatedDoc;
};
