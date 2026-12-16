import type {
  AttributeTypeCode,
  AttributeView,
  Attribute,
} from "@/modules/attribute/types";

export type GroupedAttributesByType = Record<
  AttributeTypeCode,
  Attribute & {
    list: AttributeView[];
  }
>;
