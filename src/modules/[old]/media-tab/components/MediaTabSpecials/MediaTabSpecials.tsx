import type { MediaViewCollection } from "@/modules/[old]/media/types";
import { MediaTabCollection } from "@/modules/[old]/media-tab/components";

type Props = {
  categoryUrl: string;
  specials: MediaViewCollection[];
  consumedLabel: {
    true: string;
    false: string;
  };
  currentNumber: number | null;
};

export function MediaTabSpecials({
  categoryUrl,
  specials,
  consumedLabel,
  currentNumber,
}: Props) {
  return (
    <MediaTabCollection
      collectionPluralTitle="Especiais"
      collectionSingularTitle="Especial"
      collectionSlug="especiais"
      collectionUrl={`${categoryUrl}/especiais`}
      collections={specials}
      consumedLabel={consumedLabel}
      currentNumber={currentNumber}
      structure="episodic"
      unitLabel="Episódios"
      unitSlug="episodios"
    />
  );
}
