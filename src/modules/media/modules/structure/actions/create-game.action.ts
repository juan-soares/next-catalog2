"use server";

import type { ActionResponse } from "@/shared/types";
import { createGameSchema } from "@/modules/media/modules/structure/schemas";
import { createGame } from "@/modules/media/modules/structure/services";

type Props = {
  initialState: ActionResponse;
  formData: FormData;
};

export async function createGameAction({
  initialState,
  formData,
}: Props): Promise<ActionResponse> {
  try {
    const zodValidation = createGameSchema.safeParse({
      category: formData.get("category"),
      title: formData.get("title"),
      translatedTitle: formData.get("translatedTitle"),
      release: formData.get("release"),
      synopsis: formData.get("release"),
      universeIds: formData.getAll("universeIds"),
      languageIds: formData.getAll("languageIds"),
      genreIds: formData.getAll("genreIds"),
      themeIds: formData.getAll("themeIds"),
      mostRecentFranchiseId: formData.get("mostRecentFranchiseId"),
      playersMin: formData.get("playersMin"),
      playersMax: formData.get("playersMax"),
      editionId: formData.get("editionId"),
      gameplayIds: formData.getAll("gameplayIds"),
      modeIds: formData.getAll("modeIds"),
    });

    if (!zodValidation.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodValidation.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const response = await createGame(zodValidation.data);

    if (!response.ok) {
      return { status: "error", message: response.message };
    }

    return {
      status: "success",
      message: "Game salvo com sucesso!",
      redirectTo: "",
    };
  } catch (error) {
    console.error("Erro inesperado em [createGameAction]:", error);

    return {
      status: "error",
      message: "Não foi possível criar um game devido um erro inesperado.",
    };
  }
}
