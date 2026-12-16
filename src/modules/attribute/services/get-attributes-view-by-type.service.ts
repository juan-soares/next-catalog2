import "server-only";
import type {
  AttributeTypeCode,
  AttributeView,
} from "@/modules/attribute/types";
import type { ServiceResponse } from "@/shared/types";

import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";
import { attributeRepository } from "@/modules/attribute/repository";

export async function getAttributesViewByType(
  type: AttributeTypeCode,
): Promise<ServiceResponse<AttributeView[]>> {
  const docs = await attributeRepository.find({ filters: { type } });

  return {
    ok: true,
    data: docs.map(mapAttributeDocToAttributeView),
  };
}
