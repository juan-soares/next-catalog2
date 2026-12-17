"use server";

import type { ActionResponse } from "@/shared/types";

import { createMovieSchema } from "@/modules/media-structure/movie/schemas";
import { createMovie } from "@/modules/media-structure/movie/services";

export async function createMovieAction(
  _formState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = createMovieSchema.safeParse({
      category: formData.get("category"),
      title: formData.get("title"),
      translatedTitle: formData.get("translatedTitle"),
      release: formData.get("release"),
      synopsis: formData.get("synopsis"),
      cover: formData.get("cover"),
      trailer: formData.get("trailer"),
      gallery: formData.getAll("gallery"),
      acquired: formData.get("acquired"),
      consumed: formData.get("consumed"),
    });

    if (!zodResponse.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodResponse.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const response = await createMovie(zodResponse.data);

    if (!response.ok) {
      return { status: "error", message: response.message };
    }

    return {
      status: "success",
      message: "Filme salvo com sucesso!",
      redirectTo: response.data.url,
    };
  } catch (error) {
    console.error("Erro inesperado em [createMovieAction]:", error);

    return {
      status: "error",
      message: "Não foi possível salvar o filme. Tente novamente.",
    };
  }
}
