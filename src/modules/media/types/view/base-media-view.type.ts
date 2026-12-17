import type { AssetImageView, AssetVideoView } from "@/modules/assets/types";
import type { Category } from "@/modules/media-category/types";
import type { StructureKey } from "@/modules/media-structure/types";

export type BaseMediaView = {
  id: string;
  url: string;
  category: Category;
  structure: StructureKey;

  title: string;
  translatedTitle: string | null;
  release: {
    date: string;
    year: number;
  };

  cover: AssetImageView;
  trailer: AssetVideoView;
};
