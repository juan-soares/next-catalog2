import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type {
  CreateMediaInput,
  MediaData,
  MediaView,
} from "@/modules/media/types";

import { mediaRepository } from "@/modules/media/repository";
import { generateCustomSlug } from "@/shared/utils";
import { CATEGORIES_CONFIG } from "@/modules/media-category/configs";
import { storageAsset } from "@/modules/assets/services";
import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";

export async function createMediaService(
  input: CreateMediaInput,
): Promise<ServiceResponse<MediaView>> {
  const releaseDate = new Date(input.releaseDate);
  const release = {
    date: releaseDate,
    year: releaseDate.getFullYear(),
  };

  const slug = generateCustomSlug(input.title, release.year);
  const category = CATEGORIES_CONFIG[input.category];
  const structure = STRUCTURES_CONFIG[category.structure];
  const url = `${category.url}/${slug}`;

  const cResponse = await storageAsset({
    file: input.cover,
    identifier: "medias",
    parentSlug: slug,
    fileName: "cover",
  });

  if (!cResponse.ok) {
    return {
      ok: false,
      message: cResponse.message,
    };
  }

  const baseData: MediaData = {
    url,

    title: input.title,
    translatedTitle: input.translatedTitle,
    release,
    synopsis: input.synopsis,
    cover: cResponse.data,

    category: category.key,
    structure: input.structure,
  };

  const doc = await mediaRepository.createOne(baseData);

  if (!doc) {
    console.error("Erro em [createMediaService].");

    return {
      ok: false,
      message: "Erro no banco de dados.",
    };
  }

  return {
    ok: true,
    data: mapMediaPopulatedDocToMediaView(doc),
  };
}
