import type { CoreMediaSummaryView } from "@/modules/media/core";

import Image from "next/image";
import Link from "next/link";

type Props = {
  media: CoreMediaSummaryView;
};

export function MediaCard({ media }: Props) {
  return (
    <Link href={media.url}>
      <Image
        src={media.cover.src}
        alt={media.cover.alt}
        width={60}
        height={60}
      />

      <strong>{media.title}</strong>

      <p>{media.releaseYear}</p>
    </Link>
  );
}
