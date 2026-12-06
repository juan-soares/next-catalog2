import type { AttributeDoc } from "@/modules/attribute/types";

export type FindAttributeDocProps = {
  q?: string;
  sort?: string;
  fields?: {
    _id?: AttributeDoc["_id"];
    type?: AttributeDoc["type"];
  };
};
