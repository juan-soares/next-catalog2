import "server-only";
import { Types } from "mongoose";
import type { ServiceResponse } from "@/shared/types";
import type { AttributeView } from "@/modules/attribute/types";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";
import { attributeRepository } from "@/modules/attribute/repository";

export async function getAttributeViewById(
  id: string,
): Promise<ServiceResponse<AttributeView>> {
  try {
    if (!Types.ObjectId.isValid(id)) {
      return {
        ok: false,
        message: "ID do atributo inválido.",
      };
    }

    const doc = await attributeRepository.findOne({
      filters: { _id: new Types.ObjectId(id) },
    });

    if (!doc) {
      return {
        ok: false,
        message: "Atributo não localizado.",
      };
    }

    return {
      ok: true,
      data: mapAttributeDocToAttributeView(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [getAttributeViewById]:", error);

    return {
      ok: false,
      message: "Não foi possível consultar o atributo. Tente novamente.",
    };
  }
}
