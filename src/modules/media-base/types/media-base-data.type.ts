import type { AssetData } from "@/modules/assets/types";
import type { AttributeDoc } from "@/modules/attribute/types";
import type { FranchiseDoc } from "@/modules/franchise/types";

export type MediaBaseData = {
  slug: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  synopsis: string;

  releaseDate: Date;
  releaseYear: number;

  cover: AssetData;
  trailer: AssetData | null;

  languageIds: AttributeDoc["_id"][];
  universeIds: AttributeDoc["_id"][];
  genreIds: AttributeDoc["_id"][];
  themeIds: AttributeDoc["_id"][];

  mostRecentFranchiseId: FranchiseDoc["_id"];

  acquired: boolean;
  consumed: boolean;
};
