"use server";

import type { ActionResponse } from "@/shared/types";
import { deleteMediaService } from "@/modules/media/services";
import { CATEGORIES_CONFIG } from "@/modules/category/configs";
import { deleteMediaSchema } from "@/modules/media/schemas";

export async function deleteMediaAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zod = deleteMediaSchema.safeParse({ id: formData.get("id") });

    if (!zod.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zod.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const response = await deleteMediaService(zod.data.id);

    if (!response.ok) {
      return {
        status: "error",
        message: response.message,
      };
    }

    const { url } = CATEGORIES_CONFIG[response.data.category];

    return {
      status: "success",
      message: "Midia removida com sucesso!",
      redirectTo: url,
    };
  } catch (error) {
    console.error("Erro inesperado em [deleteMediaService]: ", error);

    return {
      status: "error",
      message: "Não foi possível deletar.",
    };
  }
}
