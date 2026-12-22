import type { AssetImageView } from "@/modules/assets/types";

export type MediaView = {
  id: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  release: {
    date: string;
    year: number;
  };
  synopsis: string;

  cover: AssetImageView;
};
