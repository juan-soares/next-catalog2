import type {
  AttributeTypeCode,
  AttributeView,
} from "@/modules/attribute/types";
import type { CategoryKey } from "@/modules/category/types";
import type { MediaStructureKey } from "@/modules/media/types";
import type { TabKey } from "@/modules/media/features/tabs/types";

export type MediaStructureConfig = {
  categories: CategoryKey[];
  filters: AttributeTypeCode[];
  populate: string[];

  tabs: TabKey[];

  fields: React.ComponentType<{
    category: CategoryKey;
    structure: MediaStructureKey;
    resolutions: AttributeView[];
  }>;
};
