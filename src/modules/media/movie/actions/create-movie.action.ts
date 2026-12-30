"use server";

import type { ActionResponse } from "@/shared/types";
import { createMovieSchema } from "@/modules/media/movie";
import { createMovieService } from "@/modules/media/movie/server";

export async function createMovieAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const form = Object.fromEntries(formData.entries());
    const zod = createMovieSchema.safeParse({
      ...form,
      languageIds: formData.getAll("languageIds"),
      universeIds: formData.getAll("universeIds"),
      genreIds: formData.getAll("genreIds"),
      themeIds: formData.getAll("themeIds"),
      resolutionIds: formData.getAll("resolutionIds"),
    });

    if (!zod.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zod.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const response = await createMovieService(zod.data);

    if (!response.ok) {
      return {
        status: "error",
        message: response.message,
      };
    }

    return {
      status: "success",
      message: "Filme criado com sucesso!",
      redirectTo: response.data.url,
    };
  } catch (error) {
    console.error("Erro inesperado em [createMovieAction]: ", error);

    return {
      status: "error",
      message: "Falha ao criar filme.",
    };
  }
}
