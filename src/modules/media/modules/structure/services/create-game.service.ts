import "server-only";
import type { ServiceResponse } from "@/shared/types";
import { GameStructureInput } from "@/modules/media/modules/structure/types";
import { MediaModel } from "@/modules/media/models";

export async function createGame(
  input: GameStructureInput,
): ServiceResponse<GameView> {
  const data: GameData = {};

  const gameDoc = await MediaModel.create(data);

  return {
    ok: true,
    data: newGame,
  };
}
