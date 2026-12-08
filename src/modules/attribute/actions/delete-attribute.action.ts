"use server";

import type { ActionResponse } from "@/shared/types";
import { deleteAttributeSchema } from "@/modules/attribute/schemas";
import { deleteAttribute } from "@/modules/attribute/services";

export async function deleteAttributeAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = deleteAttributeSchema.safeParse({
      id: formData.get("id"),
    });

    if (!zodResponse.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodResponse.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const deletedAttributeResponse = await deleteAttribute(zodResponse.data.id);

    if (!deletedAttributeResponse.ok) {
      return {
        status: "error",
        message: deletedAttributeResponse.message,
      };
    }

    const { type } = deletedAttributeResponse.data;

    return {
      status: "success",
      message: "Atributo removido com sucesso!",
      redirectTo: `/atributos?type=${type}`,
    };
  } catch (error) {
    console.error("Erro inesperado em [deleteAttributeAction]:", error);

    return {
      status: "error",
      message: "Erro inesperado ao deletar atributo. Tente novamente.",
    };
  }
}
