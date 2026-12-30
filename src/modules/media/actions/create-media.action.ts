"use server";

import type { ActionResponse } from "@/shared/types";
import { mediaSchema } from "@/modules/media";

export async function createMediaAction(
  _prevState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const form = Object.fromEntries(formData.entries());
    const resolutionIds = formData.getAll("resolutionIds");

    const zod = mediaSchema.safeParse({
      ...form,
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
