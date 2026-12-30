import type { MediaListItemView } from "@/modules/media";

import Image from "next/image";
import Link from "next/link";

export function MediaCard({
  url,
  cover,
  title,
  releaseYear,
}: MediaListItemView) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={60} height={60} />

      <strong>{title}</strong>

      <p>{releaseYear}</p>
    </Link>
  );
}
