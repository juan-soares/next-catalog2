import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type { AttributeView } from "@/modules/attribute/types";
import { attributeRepository } from "@/modules/attribute/repository";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";

export async function deleteAttribute(
  id: string,
): Promise<ServiceResponse<AttributeView>> {
  const deletedDoc = await attributeRepository.deleteOne(id);

  if (!deletedDoc) {
    return {
      ok: false,
      message: "Não foi possível deletar o atributo. Tente novamente.",
    };
  }

  return {
    ok: true,
    data: mapAttributeDocToAttributeView(deletedDoc),
  };
}
