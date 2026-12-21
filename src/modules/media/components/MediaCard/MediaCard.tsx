import Image from "next/image";
import Link from "next/link";

import type { MediaBaseView } from "@/modules/media-base/types";

type Props = Pick<MediaBaseView, "url" | "cover" | "title" | "release">;

export function MediaCard({ url, cover, title, release }: Props) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={60} height={60} />

      <strong>{title}</strong>

      <p>{release.year}</p>
    </Link>
  );
}
