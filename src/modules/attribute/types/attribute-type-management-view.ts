import type { AttributeType, AttributeView } from "@/modules/attribute/types";

export type AttributeTypeManagementView = Exclude<AttributeType, "Icon"> & {
  records: AttributeView[];
};
