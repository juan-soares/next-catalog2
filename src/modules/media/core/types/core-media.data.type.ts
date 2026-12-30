import type { AssetData } from "@/modules/assets";

export type CoreMediaData = {
  slug: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  synopsis: string;

  releaseDate: Date;

  cover: AssetData;
};
