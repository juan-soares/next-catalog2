import type { MediaDetails, MediaPopulated } from "@/modules/media/types";

export function mapMediaPopulatedToDetails(
  populated: MediaPopulated,
): MediaDetails {
  return {
    id: populated._id.toString(),
    url: populated.url,
    category: populated.category,
    structure: populated.structure,

    title: populated.title,
    translatedTitle: populated.translatedTitle,
    releaseDate: populated.releaseDate.toLocaleDateString("pt-BR"),
    releaseYear: populated.releaseYear,

    cover: {
      id: populated.cover.fileName,
      src: populated.cover.url,
      alt: `Capa da mídia ${populated.title}.`,
    },
  };
}
