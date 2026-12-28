import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type {
  CreateMediaInput,
  MediaDetailsView,
} from "@/modules/media-old/types";

import { mediaRepository } from "@/modules/media-old/repository";
import {
  mapMediaInputToMediaData,
  mapMediaPopulatedDocToMediaDetails,
} from "@/modules/media-old/mappers";
import { storageAsset } from "@/modules/assets/services";
import { generateCustomSlug } from "@/shared/utils";

export async function createMediaService(
  input: CreateMediaInput,
): Promise<ServiceResponse<MediaDetailsView>> {
  try {
    const releaseDate = new Date(input.releaseDate);
    const releaseYear = releaseDate.getFullYear();
    const slug = generateCustomSlug(input.title, releaseYear);
    const url = `/${slug}`;

    const cResponse = await storageAsset({
      file: input.cover,
      fileName: "cover",
      identifier: "medias",
      parentSlug: slug,
    });

    if (!cResponse.ok) {
      return {
        ok: false,
        message: cResponse.message,
      };
    }
    const cover = cResponse.data;

    const data = mapMediaInputToMediaData({
      url,
      releaseDate,
      releaseYear,
      cover,
      input,
    });

    const doc = await mediaRepository.createOne(data);

    if (!doc) {
      return {
        ok: false,
        message: "Erro ao salvar a mídia no banco de dados.",
      };
    }

    return {
      ok: true,
      data: mapMediaPopulatedDocToMediaDetails(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [createMediaService]: ", error);

    return {
      ok: false,
      message: "Não foi possível criar a mídia.",
    };
  }
}
