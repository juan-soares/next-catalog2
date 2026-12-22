import type { CategoryKey } from "@/modules/media-category/types";

export type FindMediaDocProps = {
  q?: string;

  sortBy?: {
    title?: 1 | -1;
    createdAt?: 1 | -1;
    updatedAt?: 1 | -1;
  };

  filters?: {
    category?: CategoryKey;
  };
};
