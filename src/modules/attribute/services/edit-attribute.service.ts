import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { AttributeView } from "@/modules/attribute/types";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";
import { attributeRepository } from "@/modules/attribute/repository";

export async function editAttribute(
  input: AttributeView,
): Promise<ServiceResponse<AttributeView>> {
  const doc = await attributeRepository.updateOne(input);

  if (!doc) {
    return {
      ok: false,
      message: "Atributo não localizado para alteração.",
    };
  }

  return {
    ok: true,
    data: mapAttributeDocToAttributeView(doc),
  };
}
