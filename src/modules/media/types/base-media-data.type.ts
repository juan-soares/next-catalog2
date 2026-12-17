import type { AssetData } from "@/modules/assets/types";
import type { CategoryKey } from "@/modules/media-category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type BaseMediaData = {
  category: CategoryKey;
  structure: StructureKey;
  url: string;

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

  status: {
    acquired: boolean;
    consumed: boolean;
  };
};
