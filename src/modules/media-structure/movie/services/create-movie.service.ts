import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type {
  MovieData,
  MovieInput,
  MovieView,
} from "@/modules/media-structure/movie/types";

import { storageAsset } from "@/modules/assets/services";
import { CATEGORIES_CONFIG } from "@/modules/media-category/configs";
import { generateCustomSlug } from "@/shared/utils";
import { movieRepository } from "@/modules/media-structure/movie/repository";
import { mapMoviePopulatedDocToMovieView } from "@/modules/media-structure/movie/mappers";

export async function createMovie(
  input: MovieInput,
): Promise<ServiceResponse<MovieView>> {
  const slug = generateCustomSlug(input.title);
  const url = `${CATEGORIES_CONFIG[input.category].url}/${slug}`;

  const releaseDate = new Date(input.release);

  const release = {
    date: releaseDate,
    year: releaseDate.getUTCFullYear(),
  };

  const [coverResponse, trailerResponse] = await Promise.all([
    storageAsset({
      file: input.cover,
      fileName: "cover",
      identifier: "medias",
      parentSlug: slug,
    }),

    storageAsset({
      file: input.trailer,
      fileName: "trailer",
      identifier: "medias",
      parentSlug: slug,
    }),
  ]);

  if (!coverResponse.ok || !trailerResponse.ok) {
    return {
      ok: false,
      message: "A capa ou o trailer não puderam ser salvos.",
    };
  }

  const cover = coverResponse.data;
  const trailer = trailerResponse.data;

  const galleryResponses = await Promise.all(
    input.gallery.map((file, index) =>
      storageAsset({
        file,
        fileName: `gallery-${index}`,
        identifier: "medias",
        parentSlug: slug,
      }),
    ),
  );

  if (galleryResponses.some((response) => !response.ok)) {
    return {
      ok: false,
      message: "Alguma imagem da galeria não pode ser salva.",
    };
  }

  const gallery = galleryResponses
    .filter((response) => response.ok)
    .map((response) => response.data);

  const data: MovieData = {
    category: input.category,
    structure: CATEGORIES_CONFIG[input.category].structure,
    url,
    title: input.title,
    translatedTitle: input.translatedTitle,
    release,
    synopsis: input.synopsis,
    cover,
    trailer,
    gallery,
    status: {
      acquired: input.acquired,
      consumed: input.consumed,
    },
  };

  const doc = await movieRepository.createOne(data);

  if (!doc) {
    return {
      ok: false,
      message: "Erro ao salvar informações no banco de dados.",
    };
  }

  return {
    ok: true,
    data: mapMoviePopulatedDocToMovieView(doc),
  };
}
