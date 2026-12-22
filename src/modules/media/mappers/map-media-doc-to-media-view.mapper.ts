import type { MediaDoc, MediaView } from "@/modules/media/types";

export function mapMediaDocToMediaView(doc: MediaDoc): MediaView {
  return {
    id: doc._id.toString(),
    url: doc.url,
    title: doc.title,
    translatedTitle: doc.translatedTitle,
    release: {
      date: doc.release.date.toLocaleString("pt-br"),
      year: doc.release.year,
    },
    synopsis: doc.synopsis,

    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa da mídia ${doc.title}.`,
    },
  };
}
