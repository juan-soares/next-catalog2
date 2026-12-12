import type { AttributeType, AttributeView } from "@/modules/attribute/types";

export type GroupedAttributesByTypeAndStructure = AttributeType & {
  list: AttributeView[];
};
