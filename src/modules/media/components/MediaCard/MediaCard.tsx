import Link from "next/link";
import Image from "next/image";
import type { MediaViewRelated } from "@/modules/media/types";

export async function MediaCard({
  url,
  cover,
  title,
  release,
}: MediaViewRelated) {
  return (
    <Link href={url}>
      <Image src={cover.src} alt={cover.alt} width={200} height={300} />
      <strong>{title}</strong>
      <p>{release.year}</p>
    </Link>
  );
}
