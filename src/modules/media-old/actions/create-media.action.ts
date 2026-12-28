"use server";

import type { ActionResponse } from "@/shared/types";
import { createMediaSchema } from "@/modules/media-old/schemas";
import { createMediaService } from "@/modules/media-old/services";

export async function createMediaAction(
  _prevSate: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const form = Object.fromEntries(formData.entries());
    const zod = createMediaSchema.safeParse(form);

    if (!zod.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zod.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const response = await createMediaService(zod.data);

    if (!response.ok) {
      return {
        status: "error",
        message: response.message,
      };
    }

    const { url } = response.data;

    return {
      status: "success",
      message: "Mídia criada com sucesso!",
      redirectTo: url,
    };
  } catch (error) {
    console.error("Erro inesperado em [createMediaAction]: ", error);

    return {
      status: "error",
      message: "Não foi possível salvar a mídia.",
    };
  }
}
