"use server";

import type { ActionResponse } from "@/shared/types";
import { createAttribute } from "@/modules/attribute/services";
import { attributeInputSchema } from "@/modules/attribute/schemas";

export async function createAttributeAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = attributeInputSchema.safeParse({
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

    const attributeResponse = await createAttribute(zodResponse.data);

    if (!attributeResponse.ok) {
      return {
        status: "error",
        message: attributeResponse.message,
      };
    }

    const { type } = attributeResponse.data;

    return {
      status: "success",
      message: "Atributo criado com sucesso!",
      redirectTo: `/atributos?type=${type}`,
    };
  } catch (error) {
    console.error("Erro inesperado em [createAttributeAction]:", error);

    return {
      status: "error",
      message: "Não foi possível adicionar o atributo. Tente novamente.",
    };
  }
}
