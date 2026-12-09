"use server";

import type { ActionResponse } from "@/shared/types";
import { deleteFranchiseSchema } from "@/modules/franchise/schemas";
import { deleteFranchise } from "@/modules/franchise/services";

export async function deleteFranchiseAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = deleteFranchiseSchema.safeParse({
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

    const response = await deleteFranchise(zodResponse.data.id);

    if (!response.ok) {
      return {
        status: "error",
        message: response.message,
      };
    }

    return {
      status: "success",
      message: "Franquia removida com sucesso!",
      redirectTo: `/franquias`,
    };
  } catch (error) {
    console.error("Erro inesperado em [deleteFranchiseAction]:", error);

    return {
      status: "error",
      message: "Erro inesperado ao deletar franquia. Tente novamente.",
    };
  }
}
