import type { AssetData } from "@/modules/assets/types";

export type MediaBaseData = {
  slug: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  synopsis: string;

  releaseDate: Date;
  releaseYear: number;

  cover: AssetData;
  trailer: AssetData | null;

  acquired: boolean;
  consumed: boolean;
};
