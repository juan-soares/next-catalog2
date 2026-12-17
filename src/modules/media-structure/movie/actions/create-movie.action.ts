"use server";

import type { ActionResponse } from "@/shared/types";
import { createMovieSchema } from "../schemas";

export async function createMovieAction(
  formState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = createMovieSchema.safeParse({
      title: formData.get("title"),
      translatedTitle: formData.get("translatedTite"),
      release: formData.get("release"),
      synopsis: formData.get("synopsis"),
      cover: formData.get("cover"),
      trailer: formData.get("trailer"),
      gallery: formData.getAll("gallery"),
      acquired: formData.get("acquired"),
      consumed: formData.get("consumed"),
    });

    return {
      status: "success",
      message: "Filme salvo com sucesso!",
      redirectTo: "/",
    };
  } catch (error) {
    console.error("Erro inesperado em [createMovieAction]:", error);

    return {
      status: "error",
      message: "Não foi possível salvar o filme. Tente novamente.",
    };
  }
}
