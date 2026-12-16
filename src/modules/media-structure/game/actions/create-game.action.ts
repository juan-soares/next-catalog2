import "server-only";

import type { ActionResponse } from "@/shared/types";
import type { GameData } from "@/modules/media-structure/game/types";

import { Types } from "mongoose";
import { createGameSchema } from "@/modules/media-structure/game/schemas";
import { storageAsset } from "@/modules/assets/services";
import { generateCustomSlug } from "@/shared/utils";
import { mediaRepository } from "@/modules/media/repository";

export async function createGameAction(
  initialState: ActionResponse,
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const zodResponse = createGameSchema.safeParse({
      title: formData.get("title"),
      translatedTitle: formData.get("translatedTitle"),
      release: formData.get("release"),
      synopsis: formData.get("synopsis"),

      cover: formData.get("cover"),
      trailer: formData.get("trailer"),
      gallery: formData.getAll("gallery"),

      universeIds: formData.getAll("universeIds"),
      languageIds: formData.getAll("languageIds"),
      genreIds: formData.getAll("genreIds"),
      themeIds: formData.getAll("themeIds"),

      sequelMediaId: formData.get("sequelMediaId"),
      mostRecentFranchiseId: formData.get("mostRecentFranchiseId"),

      editionId: formData.get("editionId"),
      baseEditionId: formData.get("baseEditionId"),
      playersMin: formData.get("playersMin"),
      playersMax: formData.get("playersMax"),
      gameplayIds: formData.getAll("gameplayIds"),
    });

    if (!zodResponse.success) {
      return {
        status: "error",
        message: `Erro ao validar o formulário: ${zodResponse.error.issues
          .map((issue) => issue.message)
          .join(" ")}`,
      };
    }

    const { data: input } = zodResponse;

    const releaseDate = new Date(input.release);

    const release = {
      date: releaseDate,
      year: releaseDate.getFullYear(),
    };

    const slug = generateCustomSlug(input.title, release.year);

    const cResponse = await storageAsset({
      file: input.cover,
      identifier: "medias",
      parentSlug: slug,
      fileName: "cover",
    });

    if (!cResponse.ok) {
      return {
        status: "error",
        message: cResponse.message,
      };
    }

    const cover = cResponse.data;

    let trailer = null;

    if (input.trailer) {
      const response = await storageAsset({
        file: input.trailer,
        identifier: "medias",
        parentSlug: slug,
        fileName: "trailer",
      });

      if (!response.ok) {
        return {
          status: "error",
          message: response.message,
        };
      }

      trailer = response.data;
    }

    const storedGallery = await Promise.all(
      input.gallery.map(async (file, index) => {
        const response = await storageAsset({
          file,
          identifier: "medias",
          parentSlug: slug,
          fileName: `gallery-${index}`,
        });

        if (!response.ok) {
          console.error(response.message);
          return null;
        }

        return response.data;
      }),
    );

    const gallery = storedGallery.filter((asset) => asset !== null);

    const data: GameData = {
      title: input.title,
      translatedTitle: input.translatedTitle,
      release,
      synopsis: input.synopsis,

      cover,
      trailer,
      gallery,

      universeIds: input.universeIds.map((id) => new Types.ObjectId(id)),
      languageIds: input.languageIds.map((id) => new Types.ObjectId(id)),
      genreIds: input.genreIds.map((id) => new Types.ObjectId(id)),
      themeIds: input.themeIds.map((id) => new Types.ObjectId(id)),

      sequelMediaId: input.sequelMediaId
        ? new Types.ObjectId(input.sequelMediaId)
        : null,
      mostRecentFranchiseId: new Types.ObjectId(input.mostRecentFranchiseId),

      editionId: new Types.ObjectId(input.editionId),
      baseEditionId: input.baseEditionId
        ? new Types.ObjectId(input.baseEditionId)
        : null,
      players: {
        min: input.playersMin,
        max: input.playersMax,
      },
      gameplayIds: input.gameplayIds.map((id) => new Types.ObjectId(id)),
    };

    const doc = await mediaRepository.createOne(data);

    if (!doc) {
      return {
        status: "error",
        message:
          "Não foi possível salvar o jogo devido um problema no banco de dados.",
      };
    }

    return {
      status: "success",
      message: "Game salvo com sucesso!",
      redirectTo: doc.url,
    };
  } catch (error) {
    console.error("Erro inesperado em [createGameAction]:", error);

    return {
      status: "error",
      message: "Não foi possível adicionar o game. Tente novamente.",
    };
  }
}
