import type { AttributeDoc } from "@/modules/attribute/types";

export type FindAttributeDocProps = {
  q?: string;
  sortBy?: {
    label?: 1 | -1;
  };
  filters?: {
    _id?: AttributeDoc["_id"];
    type?: AttributeDoc["type"];
  };
};
