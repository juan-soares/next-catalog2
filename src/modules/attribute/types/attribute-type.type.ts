import type { AttributeTypeCode } from "@/modules/attribute/types";

export type AttributeType = {
  code: AttributeTypeCode;
  title: string;
  singularTitle: string;
};
