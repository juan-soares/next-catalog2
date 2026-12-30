import type { AssetData } from "@/modules/assets";
import { Types } from "mongoose";

export type CoreMediaData = {
  slug: string;
  url: string;

  title: string;
  translatedTitle: string | null;
  synopsis: string;

  releaseDate: Date;

  languageIds: Types.ObjectId[];
  universeIds: Types.ObjectId[];
  genreIds: Types.ObjectId[];
  themeIds: Types.ObjectId[];

  cover: AssetData;
};
