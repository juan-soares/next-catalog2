import type { AssetImageView } from "@/modules/assets";

export type CoreMediaSummaryView = {
  slug: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  synopsis: string;

  releaseYear: number;

  cover: AssetImageView;
};
