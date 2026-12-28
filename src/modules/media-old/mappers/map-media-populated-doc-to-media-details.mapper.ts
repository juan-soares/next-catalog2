import type {
  MediaDetailsView,
  MediaPopulatedDoc,
} from "@/modules/media-old/types";

export function mapMediaPopulatedDocToMediaDetails(
  doc: MediaPopulatedDoc,
): MediaDetailsView {
  return {
    id: doc._id.toString(),
    url: doc.url,

    title: doc.title,
    releaseDate: doc.releaseDate.toLocaleDateString("pt-BR"),
    releaseYear: doc.releaseYear,
    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa da mídia ${doc.title}`,
    },
  };
}
