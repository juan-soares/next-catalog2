import "server-only";

import type { StructureCode } from "@/modules/media/modules/structure/types";
import type { ServiceResponse } from "@/shared/types";
import type { GroupedAttributesByTypeAndStructure } from "@/modules/attribute/types";

import { getAttributeListView } from "@/modules/attribute/services";
import { ATTRIBUTE_TYPES_BY_STRUCTURE } from "@/modules/media/modules/structure/config";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

export async function getAttributesViewGroupedByType(
  structure: StructureCode,
): Promise<ServiceResponse<GroupedAttributesByTypeAndStructure[]>> {
  const response = await getAttributeListView();

  if (!response.ok) {
    return {
      ok: false,
      message: response.message,
    };
  }

  const groupedAttributes = Object.groupBy(
    response.data,
    (attribute) => attribute.type,
  );

  return {
    ok: true,
    data: ATTRIBUTE_TYPES_BY_STRUCTURE[structure].map((type) => ({
      ...ATTRIBUTE_TYPES_CONFIG[type],
      list: groupedAttributes[type] ?? [],
    })),
  };
}
