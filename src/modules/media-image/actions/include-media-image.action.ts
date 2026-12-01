"use server";

import z from "zod";
import type { ActionResponse } from "@/shared/types";
import { includeMediaImageSchema } from "@/modules/media-image/schemas";
import { includeMediaImage } from "@/modules/media-image/services";

export async function includeMediaImageAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  const result = includeMediaImageSchema.safeParse({
    mediaId: formData.get("mediaId"),
    imageNumber: formData.get("imageNumber"),
    file: formData.get("file"),
  });

  if (!result.success) {
    console.error(
      "Erro no formulário de adicionar nova imagem.",
      z.treeifyError(result.error),
    );

    return {
      status: "error",
      message: "Erro ao validar o formuário.",
    };
  }

  const { mediaId, file } = result.data;

  const mediaUrl = await includeMediaImage(mediaId, file);

  if (!mediaUrl) {
    return {
      status: "error",
      message: "Não foi possível adicionar a nova imagem. Tente novamente.",
    };
  }

  return {
    status: "success",
    message: "Imagem adicionada com sucesso!",
    redirectTo: `${mediaUrl}?tab=galeria`,
  };
}
