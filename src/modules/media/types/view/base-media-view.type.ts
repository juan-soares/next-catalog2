import type { AssetImageView, AssetVideoView } from "@/modules/assets/types";

export type BaseMediaView = {
  id: string;
  url: string;

  title: string;
  translatedTitle: string;
  release: {
    date: string;
    year: number;
  };

  cover: AssetImageView;
  trailer: AssetVideoView;
};
