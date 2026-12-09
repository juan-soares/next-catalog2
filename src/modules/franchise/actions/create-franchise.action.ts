"use server";

import type { ActionResponse } from "@/shared/types";
import { createFranchiseSchema } from "@/modules/franchise/schemas";
import { createFranchise } from "@/modules/franchise/services";

export async function createFranchiseAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = createFranchiseSchema.safeParse({
      title: formData.get("title"),
      parentFranchiseId: formData.get("parentFranchiseId"),
      logo: formData.get("logo"),
      banner: formData.get("banner"),
    });

    if (!zodResponse.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodResponse.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const result = await createFranchise(zodResponse.data);

    if (!result.ok) {
      return {
        status: "error",
        message: result.message,
      };
    }

    const { url } = result.data;

    return {
      status: "success",
      message: "Franquia salva com sucesso!",
      redirectTo: url,
    };
  } catch (error) {
    console.error("Erro inesperado em [addFranchiseAction]:", error);

    return {
      status: "error",
      message: "Não foi possível salvar a franquia. Tente novamente.",
    };
  }
}
