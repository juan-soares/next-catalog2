import type { AssetImageView } from "@/modules/assets/types";

export type MediaBaseView = {
  id: string;
  url: string;

  title: string;
  translatedTitle?: string;
  cover: AssetImageView;
  release: {
    date: string;
    year: string;
  };
};
