import type { MediaDoc, MediaListItemView } from "@/modules/media/types";

export function mapMediaDocToMediaListItem(doc: MediaDoc): MediaListItemView {
  const base = {
    id: doc._id.toString(),
    url: doc.url,
    releaseYear: doc.releaseYear,
    title: doc.title,
    cover: {
      id: doc.cover.fileName,
      alt: `Capa da mídia ${doc.title}`,
      src: doc.cover.url,
    },
  };

  return {
    ...base,
  };
}
