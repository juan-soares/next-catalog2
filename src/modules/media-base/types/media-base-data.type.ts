import type { AssetData } from "@/modules/assets/types";

export type MediaBaseData = {
  url: string;

  title: string;
  translatedTitle: string | null;

  releaseDate: Date;
  releaseYear: number;

  cover: AssetData;
};
