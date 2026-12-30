import type { AttributeView } from "@/modules/attribute";

export function mapAttributeViewToOptionView(attribute: AttributeView) {
  return {
    ...attribute,
    value: attribute.id,
  };
}
