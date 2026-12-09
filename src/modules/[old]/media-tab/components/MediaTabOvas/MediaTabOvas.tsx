import type { MediaViewCollection } from "@/modules/[old]/media/types";
import { MediaTabCollection } from "@/modules/[old]/media-tab/components";

type Props = {
  ovas: MediaViewCollection[];
  consumedLabel: {
    true: string;
    false: string;
  };
  currentNumber: number | null;
};

export function MediaTabOvas({ ovas, consumedLabel, currentNumber }: Props) {
  return (
    <MediaTabCollection
      collectionPluralTitle="Ovas"
      collectionSingularTitle="Ova"
      collectionSlug="ovas"
      collectionUrl={`/animes/ovas`}
      collections={ovas}
      consumedLabel={consumedLabel}
      currentNumber={currentNumber}
      structure="episodic"
      unitLabel="Episódios"
      unitSlug="episodios"
    />
  );
}
