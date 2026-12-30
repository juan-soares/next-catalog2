import type { ServiceResponse } from "@/shared/types";
import {
  mapMovieDocToSummaryView,
  type MovieData,
  type MovieInput,
} from "@/modules/media/movie";
import type { CoreMediaSummaryView } from "@/modules/media/core";

import { Types } from "mongoose";
import { generateCustomSlug } from "@/shared/utils";
import { CATEGORIES_CONFIG } from "@/modules/category";
import { storageAsset } from "@/modules/assets/server";
import { movieRepository } from "@/modules/media/movie/server";

export async function createMovieService(
  input: MovieInput,
): Promise<ServiceResponse<CoreMediaSummaryView>> {
  try {
    const slug = generateCustomSlug(
      input.title,
      input.releaseDate.getFullYear(),
    );
    const url = `${CATEGORIES_CONFIG[input.category].url}/${slug}`;

    const { cover, ...rest } = input;

    const coverResponse = await storageAsset({
      file: input.cover,
      fileName: "cover",
      identifier: "medias",
      parentSlug: slug,
    });

    if (!coverResponse.ok) {
      return {
        ok: false,
        message: coverResponse.message,
      };
    }

    const data: MovieData = {
      slug,
      url,
      ...rest,
      cover: coverResponse.data,
      languageIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
      universeIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
      genreIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
      themeIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
      resolutionIds: input.resolutionIds.map((id) => new Types.ObjectId(id)),
    };

    const doc = await movieRepository.createOne(data);

    if (!doc) {
      return {
        ok: false,
        message: "Falha no banco de dados.",
      };
    }

    console.log(doc);

    return {
      ok: true,
      data: mapMovieDocToSummaryView(doc),
    };
  } catch (error) {
    console.error("Erro inesperado em [createMovieService]: ", error);

    return {
      ok: false,
      message: "Falha ao criar filme.",
    };
  }
}
