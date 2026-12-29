import type { MediaBaseData, MediaBaseInput } from "@/modules/media-base/types";

type Props = {
  input: MediaBaseInput;
  identifiers: Pick<
    MediaBaseData,
    "slug" | "releaseDate" | "releaseYear" | "url" | "cover" | "trailer"
  >;
};

export function mapMediaBaseInputToData({
  input,
  identifiers,
}: Props): MediaBaseData {
  return {
    slug: identifiers.slug,
    url: identifiers.url,

    title: input.title,
    translatedTitle: input.translatedTitle,
    synopsis: input.synopsis,

    releaseDate: identifiers.releaseDate,
    releaseYear: identifiers.releaseYear,

    cover: identifiers.cover,
    trailer: identifiers.trailer,

    acquired: input.acquired,
    consumed: input.consumed,
  };
}
