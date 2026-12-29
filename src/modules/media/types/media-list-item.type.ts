import type { AssetImageView } from "@/modules/assets/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaStructureKey } from "@/modules/media/types";

export type MediaListItem = {
  id: string;
  slug: string;
  url: string;
  category: CategoryKey;
  structure: MediaStructureKey;

  title: string;
  translatedTitle: string | null;
  releaseDate: string;
  releaseYear: number;
  cover: AssetImageView;

  acquired: boolean;
  consumed: boolean;
};
