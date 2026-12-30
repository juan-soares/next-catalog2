import type { AssetImageView } from "@/modules/assets/types";

export type MediaBaseDetailsView = {
  id: string;
  url: string;
  title: string;
  translatedTitle: string | null;
  releaseYear: number;
  cover: AssetImageView;
};
