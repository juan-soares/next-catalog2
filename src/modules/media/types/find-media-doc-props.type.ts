import type { MediaCategoryCode } from "@/modules/media-category/types";

export type FindMediaDocProps = {
  q?: string;
  fields?: { id?: string; slug?: string; category?: MediaCategoryCode };
  sort?: string;
};
