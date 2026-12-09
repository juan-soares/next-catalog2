"use server";

import z from "zod";
import type { ActionResponse } from "@/shared/types";
import { deleteMediaImageSchema } from "@/modules/[old]/media-image/schemas";

export async function deleteMediaImageAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  const result = deleteMediaImageSchema.safeParse({
    id: formData.get("id"),
  });

  if (!result.success) {
    console.error("Erro ao validar a exclusão:", z.treeifyError(result.error));

    return {
      status: "error",
      message: "Erro ao validar o formuário.",
    };
  }

  const categoryCode = await deleteMediaImage(result.data.id);

  if (!categoryCode) {
    return {
      status: "error",
      message: "Não foi possível remover a imagem. Tente novamente.",
    };
  }

  return {
    status: "success",
    message: "Imagem removida com sucesso!",
    redirectTo: MEDIA_CATEGORIES_CONFIG[categoryCode].url,
  };
}
