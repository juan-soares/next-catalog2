import type { MediaCategoryInfo } from "@/modules/[old]/media-category/types";
import { MEDIA_CATEGORIES_CONFIG } from "@/modules/[old]/media-category/consts";

export const MEDIA_CATEGORIES_INFO_LIST: MediaCategoryInfo[] = Object.values(
  MEDIA_CATEGORIES_CONFIG,
).sort(
  (a, b) =>
    a.structure.localeCompare(b.structure) ||
    a.label.localeCompare(b.label, "pt-BR"),
);
