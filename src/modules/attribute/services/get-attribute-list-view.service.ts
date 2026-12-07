import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type { AttributeView } from "@/modules/attribute/types";
import { attributeRepository } from "@/modules/attribute/repository";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";

export async function getAttributeListView(): Promise<
  ServiceResponse<AttributeView[]>
> {
  try {
    const docs = await attributeRepository.find({});

    return {
      ok: true,
      data: docs.map(mapAttributeDocToAttributeView),
    };
  } catch (error) {
    console.error("Erro em [getAttributeListView]:", error);

    return {
      ok: false,
      message:
        "Não foi possível consultar a lista de atributos. Tente novamente mais tarde.",
    };
  }
}
