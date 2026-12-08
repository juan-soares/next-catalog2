import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { AttributeInput, AttributeView } from "@/modules/attribute/types";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";
import { attributeRepository } from "@/modules/attribute/repository";

export async function createAttribute(
  input: AttributeInput,
): Promise<ServiceResponse<AttributeView>> {
  const doc = await attributeRepository.createOne({
    type: input.type,
    label: input.label,
    description: input.description,
  });

  if (!doc) {
    return {
      ok: false,
      message: "Erro ao criar um atributo. Tente novamente.",
    };
  }

  return {
    ok: true,
    data: mapAttributeDocToAttributeView(doc),
  };
}
