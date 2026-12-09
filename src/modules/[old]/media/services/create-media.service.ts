"use server";

import type { ServiceResponse } from "@/shared/types";
import type { MediaView, CreateMediaInput } from "@/modules/[old]/media/types";
import type { Asset } from "@/modules/assets/types";
import { generateCustomSlug } from "@/shared/utils";
import { mediaRepository } from "@/modules/[old]/media/repository";
import { MEDIA_CATEGORIES_CONFIG } from "@/modules/[old]/media-category/consts";
import { storageAsset } from "@/modules/assets/services";

export async function createMedia(
  mediaInput: CreateMediaInput,
): Promise<ServiceResponse<MediaView>> {
  const slug = generateCustomSlug(mediaInput.title);
  const { url: categoryUrl, structure: categoryStructure } =
    MEDIA_CATEGORIES_CONFIG[mediaInput.categoryCode];
  const releaseDate = new Date(`${mediaInput.releaseDate}T00:00:00.000Z`);

  const createdCoverResponse = await storageAsset({
    file: mediaInput.cover,
    identifier: "medias",
    parentSlug: slug,
    fileName: "cover",
  });

  if (!createdCoverResponse.ok) {
    return {
      ok: false,
      message: createdCoverResponse.message,
    };
  }

  let trailer: undefined | Asset;

  if (mediaInput.trailer) {
    const createdTrailerResponse = await storageAsset({
      file: mediaInput.trailer,
      identifier: "medias",
      parentSlug: slug,
      fileName: "trailer",
    });

    if (!createdTrailerResponse.ok) {
      return {
        ok: false,
        message: createdTrailerResponse.message,
      };
    } else {
      trailer = createdTrailerResponse.data;
    }
  }

  const mediaData = {
    slug,
    url: `${categoryUrl}/${slug}`,
    categoryCode: mediaInput.categoryCode,
    categoryStructure,

    info: {
      title: mediaInput.title,
      translatedTitle: mediaInput.translatedTitle,
      release: {
        date: releaseDate,
        year: releaseDate.getUTCFullYear(),
      },
      synopsis: mediaInput.synopsis,
      cover: createdCoverResponse.data,
      trailer,
    },

    attributes: {
      languageIds: mediaInput.languageIds,
      genreIds: mediaInput.genreIds,
      universeIds: mediaInput.universeIds,
      themeIds: mediaInput.themeIds,
    },

    continuity: {
      previousId: mediaInput.previousId || null,
    },

    franchises: {
      main: mediaInput.franchiseId || null,
    },
  };

  const createdMedia = await mediaRepository.createOne(mediaData);

  if (!createdMedia) {
    return {
      ok: false,
      message: "A operação de criação da mídia no banco de dados falhou.",
    };
  }

  return {
    ok: true,
    data: createdMedia,
  };
}
