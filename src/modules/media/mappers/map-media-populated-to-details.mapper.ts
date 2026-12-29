import type { MediaDetails, MediaPopulated } from "@/modules/media/types";
import { mapFranchiseDocToFranchiseView } from "@/modules/franchise/mappers";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";

export function mapMediaPopulatedToDetails(
  populated: MediaPopulated,
): MediaDetails {
  return {
    id: populated._id.toString(),
    slug: populated.slug,
    url: populated.url,
    category: populated.category,
    structure: populated.structure,

    title: populated.title,
    translatedTitle: populated.translatedTitle,
    releaseDate: populated.releaseDate.toLocaleDateString("pt-BR"),
    releaseYear: populated.releaseYear,
    synopsis: populated.synopsis,

    cover: {
      id: populated.cover.fileName,
      src: populated.cover.url,
      alt: `Capa da mídia ${populated.title}.`,
    },

    trailer: populated.trailer
      ? {
          src: populated.trailer.url,
          type: populated.trailer.mimeType,
        }
      : null,

    languages: populated.languageIds.map(mapAttributeDocToAttributeView),
    universes: populated.universeIds.map(mapAttributeDocToAttributeView),
    genres: populated.genreIds.map(mapAttributeDocToAttributeView),
    themes: populated.themeIds.map(mapAttributeDocToAttributeView),

    mostRecentFranchise: mapFranchiseDocToFranchiseView(
      populated.mostRecentFranchiseId,
    ),

    acquired: populated.acquired,
    consumed: populated.consumed,
  };
}
