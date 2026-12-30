"use server";

import type { ActionResponse } from "@/shared/types";

export async function createMediaAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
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
