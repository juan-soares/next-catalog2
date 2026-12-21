import type { AssetData } from "@/modules/assets/types";

export type MediaBaseData = {
  url: string;

  title: string;
  translatedTitle?: string;
  cover: AssetData;
  release: {
    date: Date;
    year: number;
  };
};
