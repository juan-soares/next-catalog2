import type { CategoryKey } from "@/modules/category/types";

export type FindMediaDocProps = {
  search?: string;

  sortBy?: {
    title?: 1 | -1;
    updatedAt?: 1 | -1;
  };

  filters?: {
    url?: string;
    category?: CategoryKey;
  };
};
