import type { MediaBaseView } from "@/modules/media-base/types";
import type { MediaPopulatedDoc } from "@/modules/media/types";

export function mapMediaBaseDocToMediaBaseView(
  doc: MediaPopulatedDoc,
): MediaBaseView {
  return {
    id: doc._id.toString(),
    url: doc.url,

    title: doc.title,
    translatedTitle: doc.translatedTitle,
    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa da mídia ${doc.title}.`,
    },
    release: {
      date: doc.release.date.toLocaleDateString("pt-BR"),
      year: doc.release.year.toString(),
    },
  };
}
