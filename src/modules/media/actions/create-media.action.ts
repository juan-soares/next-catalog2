"use server";

import type { ActionResponse } from "@/shared/types";
import { mediaSchema } from "@/modules/media";

export async function createMediaAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const form = Object.fromEntries(formData.entries());
    const languageIds = formData.getAll("languageIds");
    const universeIds = formData.getAll("universeIds");
    const genreIds = formData.getAll("genreIds");
    const themeIds = formData.getAll("themeIds");
    const resolutionIds = formData.getAll("resolutionIds");

    const zod = mediaSchema.safeParse({
      ...form,
      languageIds,
      universeIds,
      genreIds,
      themeIds,
      resolutionIds,
    });

    console.log(zod.data);

    return {
      status: "success",
      message: "Midia salva com sucesso!",
      redirectTo: "",
    };
  } catch (error) {
    console.error("Erro inesperado em [createMediaAction]: ", error);

    return {
      status: "error",
      message: "Falha ao salvar mídia.",
    };
  }
}
