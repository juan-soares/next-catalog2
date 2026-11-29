import type { MediaViewCollection } from "@/modules/media/types";
import { MediaTabCollection } from "@/modules/media-tab/components";

type Props = {
  categoryUrl: string;
  seasons: MediaViewCollection[];
  consumedLabel: {
    true: string;
    false: string;
  };
  currentNumber: number | null;
};

export function MediaTabSeasons({
  categoryUrl,
  seasons,
  consumedLabel,
  currentNumber,
}: Props) {
  return (
    <MediaTabCollection
      collectionPluralTitle="Temporadas"
      collectionSingularTitle="Temporada"
      collectionSlug="temporadas"
      collectionUrl={`${categoryUrl}/temporadas`}
      collections={seasons}
      consumedLabel={consumedLabel}
      currentNumber={currentNumber}
      structure="episodic"
      unitLabel="Episódios"
      unitSlug="episodios"
    />
  );
}
