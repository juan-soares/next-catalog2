"use server";

import { ServiceResponse } from "@/shared/types";
import type {
  AttributeTypeCode,
  AttributeView,
} from "@/modules/attribute/types";
import { attributeRepository } from "@/modules/attribute/repository";

export async function getAttributesByType(
  type: AttributeTypeCode,
): Promise<ServiceResponse<AttributeView[]>> {
  const data = await attributeRepository.find({ fields: { type } });

  return {
    ok: true,
    data,
  };
}
