import type { CoreMediaSummaryView } from "@/modules/media/core";
import type { MovieDoc } from "@/modules/media/movie";

export function mapMovieDocToSummaryView(doc: MovieDoc): CoreMediaSummaryView {
  return {
    id: doc._id.toString(),
    slug: doc.slug,
    url: doc.url,

    title: doc.title,
    translatedTitle: doc.translatedTitle,
    synopsis: doc.synopsis,
    releaseYear: doc.releaseDate.getFullYear(),

    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa do filme ${doc.title}.`,
    },
  };
}
