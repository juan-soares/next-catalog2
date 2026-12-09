"use server";

import type { ActionResponse } from "@/shared/types";
import { createMediaSchema } from "@/modules/[old]/media/schemas";
import { createMedia } from "@/modules/[old]/media/services";

export async function createEpisodicMediaAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const result = createMediaSchema.safeParse({
      categoryCode: formData.get("categoryCode"),

      title: formData.get("title"),
      translatedTitle: formData.get("translatedTitle"),
      releaseDate: formData.get("releaseDate"),
      synopsis: formData.get("synopsis"),

      cover: formData.get("cover"),
      trailer: formData.get("trailer"),

      languageIds: formData.getAll("languageIds"),
      genreIds: formData.getAll("genreIds"),
      universeIds: formData.getAll("universeIds"),
      themeIds: formData.getAll("themeIds"),

      previousId: formData.get("previousId"),

      franchiseId: formData.get("franchiseId"),
    });

    if (!result.success) {
      return {
        status: "error",
        message:
          result.error.issues[0]?.message ?? "Dados do formulário inválidos.",
      };
    }

    const createMediaResponse = await createMedia(result.data);

    if (!createMediaResponse.ok) {
      return {
        status: "error",
        message: createMediaResponse.message,
      };
    }

    const { url } = createMediaResponse.data;

    return {
      status: "success",
      message: "Mídia salva com sucesso!",
      redirectTo: url,
    };
  } catch (error) {
    console.error("[createEpisodicMediaAction]: Erro inesperado.", error);

    return {
      status: "error",
      message: "Não foi possível criar a mídia. Tente novamente.",
    };
  }
}
