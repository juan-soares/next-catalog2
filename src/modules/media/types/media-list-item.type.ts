import type { AssetImageView } from "@/modules/assets/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaStructureKey } from "./media-structure-key.type";

export type MediaListItem = {
  id: string;
  url: string;
  category: CategoryKey;
  structure: MediaStructureKey;

  title: string;
  translatedTitle: string | null;
  releaseDate: string;
  releaseYear: number;
  cover: AssetImageView;
};
