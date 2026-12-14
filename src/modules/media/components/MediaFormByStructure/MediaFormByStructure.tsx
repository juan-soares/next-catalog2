import type { StructureCode } from "@/modules/media-structure/types";

import { notFound } from "next/navigation";
import { GameForm } from "@/modules/media-structure/game/components";


type Props = {
  structure: StructureCode;
};

export function MediaFormByStructure({ structure }: Props) {
  switch (structure) {
    case "game":
      return <GameForm />;

    default:
      notFound();
  }
}
