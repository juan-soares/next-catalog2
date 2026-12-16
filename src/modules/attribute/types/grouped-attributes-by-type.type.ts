import type {
  AttributeTypeCode,
  AttributeView,
  AttributeType,
} from "@/modules/attribute/types";

export type GroupedAttributesByType = Record<
  AttributeTypeCode,
  AttributeType & {
    list: AttributeView[];
  }
>;
