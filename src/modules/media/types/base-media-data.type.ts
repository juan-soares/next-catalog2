import type { AssetData } from "@/modules/assets/types";
import type { AttributeDoc } from "@/modules/attribute/types";
import type { FranchiseDoc } from "@/modules/franchise/types";
import type { BaseMediaDoc } from "@/modules/media/types";

export type BaseMediaData = {
  title: string;
  translatedTitle: string | null;
  release: {
    date: Date;
    year: number;
  };
  synopsis: string;

  cover: AssetData;
  trailer: AssetData | null;
  gallery: AssetData[];

  universeIds: AttributeDoc["_id"][];
  languageIds: AttributeDoc["_id"][];
  genreIds: AttributeDoc["_id"][];
  themeIds: AttributeDoc["_id"][];

  sequelMediaId: BaseMediaDoc["_id"] | null;
  mostRecentFranchiseId: FranchiseDoc["_id"];
};
