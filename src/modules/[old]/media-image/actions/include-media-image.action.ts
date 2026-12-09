"use server";

import type { ActionResponse } from "@/shared/types";
import { includeMediaImageSchema } from "@/modules/[old]/media-image/schemas";
import { includeMediaImage } from "@/modules/[old]/media-image/services";

export async function includeMediaImageAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const result = includeMediaImageSchema.safeParse({
      mediaId: formData.get("mediaId"),
      file: formData.get("file"),
    });

    if (!result.success) {
      return {
        status: "error",
        message:
          result.error.issues[0]?.message ?? "Dados do formulário inválidos.",
      };
    }

    const { mediaId, file } = result.data;
    const includeMediaImageResponse = await includeMediaImage(mediaId, file);

    if (!includeMediaImageResponse.ok) {
      return {
        status: "error",
        message: includeMediaImageResponse.message,
      };
    }

    return {
      status: "success",
      message: "Imagem adicionada com sucesso!",
      redirectTo: `${includeMediaImageResponse.data}?tab=galeria`,
    };
  } catch (error) {
    console.error("[includeMediaImageAction]: Erro inesperado.", error);

    return {
      status: "error",
      message: "Não foi possível adicionar a nova imagem. Tente novamente.",
    };
  }
}
