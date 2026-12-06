import { AttributeDoc, AttributeView } from "@/modules/attribute/types";

export function mapAttributeDocToAttributeView(
  doc: AttributeDoc,
): AttributeView {
  return {
    id: doc._id.toString(),
    type: doc.type,
    label: doc.label,
    description: doc.description,
  };
}
