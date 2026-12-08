"use server";

import type { ActionResponse } from "@/shared/types";
import { attributeEditSchema } from "@/modules/attribute/schemas";
import { editAttribute } from "@/modules/attribute/services";

export async function editAttributeAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = attributeEditSchema.safeParse({
      id: formData.get("id"),
      type: formData.get("type"),
      label: formData.get("label"),
      description: formData.get("description"),
    });

    if (!zodResponse.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodResponse.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const editAttributeResponse = await editAttribute(zodResponse.data);

    if (!editAttributeResponse.ok) {
      return {
        status: "error",
        message: "Atributo não encontrado para edição.",
      };
    }

    const { type } = editAttributeResponse.data;

    return {
      status: "success",
      message: "Atributo atualizado com sucesso!",
      redirectTo: `/atributos?type=${type}`,
    };
  } catch (error) {
    console.error("Erro inesperado em [editAttributeAction]:", error);

    return {
      status: "error",
      message: "Não foi possível editar o atributo. Tente novamente.",
    };
  }
}
