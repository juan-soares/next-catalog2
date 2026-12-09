import Link from "next/link";
import Image from "next/image";
import type { MediaViewBase } from "@/modules/media/types/media-view";

type Props = Pick<MediaViewBase, "url" | "cover" | "title" | "release">;

export async function MediaCard({ url, cover, title, release }: Props) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={200} height={300} />

      <strong>{title}</strong>
      <p>{release.year}</p>
    </Link>
  );
}
