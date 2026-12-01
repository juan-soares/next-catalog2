import Image from "next/image";
import type { MediaViewGalleryItem } from "@/modules/media/types";
import { IncludeMediaImageForm } from "@/modules/media-image/components";

type Props = {
  mediaId: string;
  gallery: MediaViewGalleryItem[];
};

export function MediaTabGallery({ mediaId, gallery }: Props) {
  return (
    <section>
      <h2>Galeria</h2>

      <IncludeMediaImageForm
        mediaId={mediaId}
        imageNumber={gallery.length + 1}
      />

      {!gallery.length && <p>Sem registros.</p>}

      <ul>
        {gallery.map(({ id, src, alt }) => (
          <li key={id}>
            <Image key={id} src={src} alt={alt} width={60} height={60} />
          </li>
        ))}
      </ul>
    </section>
  );
}
