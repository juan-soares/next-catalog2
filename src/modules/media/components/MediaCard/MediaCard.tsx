import Image from "next/image";
import Link from "next/link";

import type { MediaListItemView } from "@/modules/media/types";

export function MediaCard({ url, cover, title, release }: MediaListItemView) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={60} height={60} />

      <strong>{title}</strong>

      <p>{release.year}</p>
    </Link>
  );
}
