import type { Category, CategoryKey } from "@/modules/media-category/types";

export type StructureComponentsConfig = {
  create: React.ComponentType<{ category: CategoryKey }>;
  list: React.ComponentType<{ category: Category }>;
  media: React.ComponentType<{ slug: string }>;
};
