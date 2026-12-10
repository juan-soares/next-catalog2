import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import type { FranchiseView } from "@/modules/franchise/types";
import type { MediaDocPopulated } from "@/modules/media/types/media-doc";
import type { MediaView } from "@/modules/media/types/media-view";
import { convertDateIntoFormatedString } from "@/shared/utils";

export function mapMediaPopulatedDocToMediaView(
  doc: MediaDocPopulated,
  subfranchises: FranchiseView[],
): MediaView {
  return {
    id: doc._id.toString(),
    category: doc.category,
    structure: doc.structure,
    slug: doc.slug,
    url: doc.url,

    title: doc.title,
    translatedTitle: doc.translatedTitle,
    release: {
      year: doc.release.year,
      date: convertDateIntoFormatedString(doc.release.date),
    },
    synopsis: doc.synopsis,

    cover: {
      id: doc.cover.fileName,
      src: doc.cover.url,
      alt: `Capa da mídia ${doc.title}.`,
    },
    trailer: doc.trailer ? { src: doc.trailer.url, type: "video/mp4" } : null,

    attributes: {
      languages: doc.attributes.languageIds.map(mapAttributeDocToAttributeView),
      universes: doc.attributes.universeIds.map(mapAttributeDocToAttributeView),
      genres: doc.attributes.genreIds.map(mapAttributeDocToAttributeView),
      themes: doc.attributes.themeIds.map(mapAttributeDocToAttributeView),
    },

    gallery: doc.gallery.map(({ _id, url }, index) => ({
      id: _id.toString(),
      src: url,
      alt: `Imagem ${index} da mídia ${doc.title}.`,
    })),

    franchises: {
      main: mapFranchiseDocToFranchiseView(doc.mostRecentFranchiseId),
      subs: subfranchises,
    },
  };
}
