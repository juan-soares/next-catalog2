import { HydratedDocument } from "mongoose";

import type { AssetData } from "@/modules/assets/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MovieData } from "@/modules/media-structure-movie/types";

export type MediaData = {
  url: string;
  title: string;
  releaseDate: Date;
  releaseYear: number;
  cover: AssetData;
} & MovieData;

export type MediaDoc = HydratedDocument<MediaData>;

export type MediaPopulatedDoc = Omit<MediaDoc, ""> & {};

export type FindMediaDoc = {
  search?: string;

  sortBy?: {
    title?: 1 | -1;
    updatedAt?: 1 | -1;
  };

  filters?: {
    category?: CategoryKey;
  };
};
