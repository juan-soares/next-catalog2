import type { MediaDetails } from "@/modules/media/types";

import Image from "next/image";
import { deleteMediaAction } from "@/modules/media/actions";
import { FormDeleteBtn, FormEditBtn } from "@/shared/components";
import { FranchiseCard } from "@/modules/franchise/components";

type Props = Pick<
  MediaDetails,
  | "id"
  | "url"
  | "cover"
  | "trailer"
  | "title"
  | "translatedTitle"
  | "releaseYear"
  | "synopsis"
  | "mostRecentFranchise"
  | "acquired"
  | "consumed"
>;

export function MediaHero({
  id,
  url,
  cover,
  trailer,
  title,
  translatedTitle,
  releaseYear,
  synopsis,
  mostRecentFranchise,
  acquired,
  consumed,
}: Props) {
  return (
    <header>
      <div>
        <Image src={cover.src} alt={cover.alt} width={60} height={60} />
      </div>

      <div>
        {trailer && (
          <video src={trailer.src} autoPlay loop muted controls playsInline />
        )}

        <div>
          <div>
            <FormEditBtn id={id} url={url} />
            <FormDeleteBtn deleteAction={deleteMediaAction} id={id} />
          </div>

          <div>
            <h1>{title}</h1>
            <h2>{translatedTitle}</h2>

            <span>{releaseYear}</span>

            <p>{synopsis}</p>

            <FranchiseCard {...mostRecentFranchise} />

            <div>
              <button>{acquired ? "Adquirido" : "Adquirir"}</button>
              <button>{consumed ? "Consumido" : "Consumir"}</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
