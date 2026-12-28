import type { MediaDoc, MediaListItem } from "@/modules/media/types";

export function mapMediaDocToListItem(doc: MediaDoc): MediaListItem {
  return {
    id: doc._id.toString(),
    url: doc.url,

    title: doc.title,
    translatedTitle: doc.translatedTitle,

    releaseDate: doc.releaseDate.toLocaleDateString("pt-BR"),
    releaseYear: doc.releaseYear,

    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa da mídia ${doc.cover.title}.`,
    },
  };
}
