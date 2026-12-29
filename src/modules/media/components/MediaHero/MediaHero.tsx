import type { MediaDetails } from "@/modules/media/types";

import Image from "next/image";
import { deleteMediaAction } from "@/modules/media/actions";
import { FormDeleteBtn, FormEditBtn } from "@/shared/components";

type Props = Pick<
  MediaDetails,
  "id" | "url" | "cover" | "title" | "translatedTitle" | "releaseYear"
>;

export function MediaHero({
  id,
  url,
  cover,
  title,
  translatedTitle,
  releaseYear,
}: Props) {
  return (
    <header>
      <div>
        <Image src={cover.src} alt={cover.alt} width={60} height={60} />
      </div>

      <div>
        <video />

        <div>
          <FormEditBtn id={id} url={url} />
          <FormDeleteBtn deleteAction={deleteMediaAction} id={id} />
        </div>

        <div>
          <h1>{title}</h1>
          <h2>{translatedTitle}</h2>

          <span>{releaseYear}</span>
        </div>
      </div>
    </header>
  );
}
