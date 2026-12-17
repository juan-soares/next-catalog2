import { CATEGORIES_CONFIG } from "@/modules/media-category/configs";
import type {
  MoviePopulatedDoc,
  MovieView,
} from "@/modules/media-structure/movie/types";

export function mapMoviePopulatedDocToMovieView(
  doc: MoviePopulatedDoc,
): MovieView {
  return {
    id: doc._id.toString(),
    url: doc.url,
    category: CATEGORIES_CONFIG[doc.category],
    structure: doc.structure,
    title: doc.title,
    translatedTitle: doc.translatedTitle,
    release: {
      date: doc.release.date.toLocaleDateString(),
      year: doc.release.year,
    },
    cover: {
      id: doc.cover.fileName,
      alt: `Capa do filme ${doc.title}.`,
      src: doc.cover.url,
    },
    trailer: { src: doc.trailer.url, type: doc.trailer.mimeType },
  };
}
