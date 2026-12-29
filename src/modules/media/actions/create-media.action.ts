"use server";

import type { ActionResponse } from "@/shared/types";
import { mediaInputSchema } from "@/modules/media/schemas";
import { mapMediaInputToData } from "@/modules/media/mappers";
import { storageAsset } from "@/modules/assets/services";
import { generateCustomSlug } from "@/shared/utils";
import { CATEGORIES_CONFIG } from "@/modules/category/configs";
import { createMediaService } from "@/modules/media/services";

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

    const zod = mediaInputSchema.safeParse({
      ...form,
      languageIds,
      universeIds,
      genreIds,
      themeIds,
      resolutionIds,
    });

    if (!zod.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zod.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const releaseDate = new Date(zod.data.releaseDate);
    const releaseYear = releaseDate.getFullYear();
    const slug = generateCustomSlug(zod.data.title, releaseYear);
    const url = `${CATEGORIES_CONFIG[zod.data.category].url}/${slug}`;

    const coverResponse = await storageAsset({
      file: zod.data.cover,
      fileName: "cover",
      identifier: "medias",
      parentSlug: slug,
    });

    if (!coverResponse.ok) {
      return {
        status: "error",
        message: coverResponse.message,
      };
    }

    const cover = coverResponse.data;

    let trailer = null;

    if (zod.data.trailer) {
      const response = await storageAsset({
        file: zod.data.trailer,
        fileName: "trailer",
        identifier: "medias",
        parentSlug: slug,
      });

      if (!response.ok) {
        return {
          status: "error",
          message: response.message,
        };
      }

      trailer = response.data;
    }

    const data = mapMediaInputToData({
      input: zod.data,
      identifiers: {
        releaseDate,
        releaseYear,
        url,
        slug,
        cover,
        trailer,
      },
    });

    const response = await createMediaService(data);

    if (!response.ok) {
      return {
        status: "error",
        message: response.message,
      };
    }

    return {
      status: "success",
      message: "Mídia criada com sucesso!",
      redirectTo: response.data.url,
    };
  } catch (error) {
    console.error("Erro inesperado em [createMediaAction]: ", error);

    return {
      status: "error",
      message: "A operação de criar midia falhou.",
    };
  }
}
