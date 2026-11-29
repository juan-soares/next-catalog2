import Image from "next/image";
import type { MediaViewGalleryItem } from "@/modules/media/types";

type Props = {
  gallery: MediaViewGalleryItem[];
};

export function MediaTabGallery({ gallery }: Props) {
  return (
    <section>
      <h2>Galeria</h2>

      {!gallery.length && <p>Sem registros.</p>}

      {gallery.map((image) => (
        <Image
          key={image.id}
          src={image.src}
          alt={image.alt}
          width={60}
          height={60}
        />
      ))}
    </section>
  );
}
