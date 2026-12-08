import type { AttributeTypeCode } from "@/modules/attribute/types";

export type Attribute = {
  type: AttributeTypeCode;
  label: string;
  description: string;
};
