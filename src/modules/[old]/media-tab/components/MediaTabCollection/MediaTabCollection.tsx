import type { MediaCategoriesStructureCode } from "@/modules/media-category-structure/types";
import { MediaViewCollection } from "@/modules/[old]/media/types";
import { LanguagesIcon, PlusCircleIcon, Tv2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MediaUnitList } from "../MediaUnitList";

type Props = {
  collectionPluralTitle: string;
  collectionSingularTitle: string;
  collectionUrl: string;
  collectionSlug: string;
  unitSlug: string;
  unitLabel: string;
  collections: MediaViewCollection[];
  consumedLabel: { true: string; false: string };
  structure: Extract<
    MediaCategoriesStructureCode,
    "episodic" | "music" | "volume"
  >;
  currentNumber: number | null;
};

export function MediaTabCollection({
  collectionPluralTitle,
  collectionSingularTitle,
  collectionUrl,
  collections,
  consumedLabel,
  unitLabel,
  unitSlug,
  collectionSlug,
  currentNumber,
  structure,
}: Props) {
  return (
    <section>
      <div>
        <h2>{collectionPluralTitle}</h2>

        <Link href={`${collectionUrl}/adicionar`}>
          <PlusCircleIcon />
        </Link>
      </div>

      {!collections.length && <p>Sem registros.</p>}

      <ul>
        {collections.map(
          ({
            id,
            number,
            title,
            releaseYear,
            languages,
            resolutions,
            cover,
            synopsis,
            status,
            units,
          }) => (
            <li key={id}>
              <Image src={cover.src} alt={cover.alt} width={60} height={60} />

              <div>
                <h3>{`(${releaseYear}) ${number}ª ${collectionSingularTitle} ${title && `: ${title}`}`}</h3>

                <div>
                  <div>
                    <LanguagesIcon />
                    {languages.map(({ label }) => label).join(", ")}
                  </div>

                  <div>
                    <Tv2Icon />
                    {resolutions.map(({ label }) => label).join(", ")}
                  </div>
                </div>

                <p>{synopsis}</p>

                <div>
                  <span>{status.acquired ? "Adquirido" : "Adquirir"}</span>
                  <span>
                    {status.consumed ? consumedLabel.true : consumedLabel.false}
                  </span>
                </div>
              </div>

              <div>
                <Link href={`?tab=${collectionSlug}&n=${number}`}>
                  {unitLabel}
                </Link>

                {currentNumber === number && (
                  <div>
                    <Link
                      href={`${collectionSlug}/${id}/${unitSlug}/adicionar`}
                    >
                      <PlusCircleIcon />
                    </Link>

                    <MediaUnitList units={units} structure={structure} />
                  </div>
                )}
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
