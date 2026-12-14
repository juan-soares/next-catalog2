import Image from "next/image";
import Link from "next/link";

import type { BaseMediaView } from "@/modules/media/types/view";

type Props = Pick<BaseMediaView, "url" | "cover" | "title" | "release">;

export function MediaCard({ url, cover, title, release }: Props) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={60} height={60} />

      <strong>{title}</strong>

      <p>{release.year}</p>
    </Link>
  );
}
