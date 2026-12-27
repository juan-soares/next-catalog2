import type { CategoryKey } from "@/modules/category/types";

export type MediaDoc = {};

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
