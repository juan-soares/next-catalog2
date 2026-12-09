import { HydratedDocument } from "mongoose";
import type { CategoryCode } from "@/modules/media/modules/category/types";
import type { AssetDoc } from "@/modules/assets/types";
import { AttributeDoc } from "@/modules/attribute/types";
import { FranchiseDoc } from "@/modules/franchise/types";

export type MediaDocBase = HydratedDocument<{
  category: CategoryCode;
  structure: string;

  slug: string;
  url: string;

  title: string;
  translatedTitle: string;
  release: {
    year: number;
    date: Date;
  };
  synopsis: string;

  cover: AssetDoc;
  trailer: AssetDoc | null;

  attributes: {
    languageIds: AttributeDoc["_id"][];
    universeIds: AttributeDoc["_id"][];
    genreIds: AttributeDoc["_id"][];
    themeIds: AttributeDoc["_id"][];
  };

  gallery: AssetDoc[];

  mostRecentFranchiseId: FranchiseDoc["_id"];
}>;
