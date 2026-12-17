import type { CategoryKey } from "@/modules/media-category/types";

export type FindMovieDocProps = {
  q?: string;
  sortBy?: { label?: 1 | -1 };
  filters?: {
    slug?: string;
    category?: CategoryKey;
  };
};
