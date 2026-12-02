import Link from "next/link";
import Image from "next/image";
import type { MediaViewBase } from "@/modules/media/types";

type Props = {
  url: MediaViewBase["url"];
  cover: MediaViewBase["info"]["cover"];
  title: MediaViewBase["info"]["title"];
  release: MediaViewBase["info"]["release"];
};

export async function MediaCard({ url, cover, title, release }: Props) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={200} height={300} />
      <strong>{title}</strong>
      <p>{release.year}</p>
    </Link>
  );
}
