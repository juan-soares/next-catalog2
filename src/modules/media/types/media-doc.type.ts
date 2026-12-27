import { HydratedDocument } from "mongoose";
import type { AssetData } from "@/modules/assets/types";
import type { CategoryKey } from "@/modules/category/types";

export type MediaData = {
  id: string;
  url: string;
  title: string;
  releaseDate: Date;
  releaseYear: number;
  cover: AssetData;
};

export type MediaDoc = HydratedDocument<MediaData>;

export type FindMediaDoc = {
  search?: string;

  sortBy?: {
    label?: 1 | -1;
    updatedAt?: 1 | -1;
  };

  filters?: {
    category?: CategoryKey;
  };
};
