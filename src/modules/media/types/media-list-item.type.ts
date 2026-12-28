import type { AssetImageView } from "@/modules/assets/types";

export type MediaListItem = {
  id: string;
  url: string;
  title: string;
  translatedTitle: string | null;
  releaseDate: string;
  releaseYear: number;
  cover: AssetImageView;
};
