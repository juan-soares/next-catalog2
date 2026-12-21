import "server-only";

import type { StructureKey } from "@/modules/media-structure/types";
import type { ServiceResponse } from "@/shared/types";
import type { MediaFilterView } from "@/modules/media/types";

import { STRUCTURES_CONFIG } from "@/modules/media-structure/config";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";
import { getAttributeListView } from "@/modules/attribute/services";

export async function getMediaFiltersByStructure(
  structure: StructureKey,
): Promise<ServiceResponse<MediaFilterView[]>> {
  const attributeTypes = STRUCTURES_CONFIG[structure].attributes;

  const aResponse = await getAttributeListView();

  if (!aResponse.ok) {
    return {
      ok: false,
      message: aResponse.message,
    };
  }

  const filters = attributeTypes.map((type) => {
    const { title, code } = ATTRIBUTE_TYPES_CONFIG[type];

    const attributes = aResponse.data.filter(
      (attribute) => attribute.type === code,
    );

    return {
      title,
      fieldName: code,
      options: attributes.map(({ id, label }) => ({
        value: id,
        label,
      })),
    };
  });

  return {
    ok: true,
    data: filters,
  };
}
