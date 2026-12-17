import type { CategoryKey } from "@/modules/media-category/types";

export type StructureComponentsConfig = {
  create: React.ComponentType<{ category: CategoryKey }>;
};
