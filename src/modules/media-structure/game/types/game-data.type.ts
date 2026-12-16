import type { AttributeDoc } from "@/modules/attribute/types";
import type { BaseMediaData, BaseMediaDoc } from "@/modules/media/types";

export type GameData = BaseMediaData & {
  editionId: AttributeDoc["_id"];
  baseEditionId: BaseMediaDoc["_id"] | null;

  players: {
    min: number;
    max: number;
  };

  gameplayIds: AttributeDoc["_id"][];
};
