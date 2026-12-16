import { notFound } from "next/navigation";

import type { StructureCode } from "@/modules/media-structure/types";
import type { GroupedAttributesByType } from "@/modules/attribute/types";
import type { BaseMediaView } from "@/modules/media/types";

import { GameForm } from "@/modules/media-structure/game/components";

type Props = {
  structure: StructureCode;
  medias: BaseMediaView[];
  attributes: GroupedAttributesByType;
};

export function MediaFormByStructure({ structure, medias, attributes }: Props) {
  switch (structure) {
    case "game":
      return <GameForm medias={medias} attributes={attributes} />;

    default:
      notFound();
  }
}
