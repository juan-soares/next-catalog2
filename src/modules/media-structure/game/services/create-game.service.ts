import "server-only";

import type { ServiceResponse } from "@/shared/types";
import type {
  GameData,
  GameInputs,
  GameView,
} from "@/modules/media-structure/game/types";
import { mapGamePopulatedDocToGameView } from "@/modules/media-structure/game/mappers";

export async function createGame(
  input: GameInputs,
): Promise<ServiceResponse<GameView>> {
  const data: GameData = {};

  const doc = await mediaRepository.createOne(data);

  if (!doc) {
    console.error("Erro em [createGame]: o banco de dados falhou.");
    return {
      ok: false,
      message: "Não foi possível salvar o jogo. Tente novamente.",
    };
  }

  return {
    ok: true,
    data: mapGamePopulatedDocToGameView(doc),
  };
}
