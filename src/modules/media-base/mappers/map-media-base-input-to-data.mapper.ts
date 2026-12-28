import type { MediaBaseData, MediaBaseInput } from "@/modules/media-base/types";

type Props = {
  input: MediaBaseInput;
  identifiers: Pick<
    MediaBaseData,
    "releaseDate" | "releaseYear" | "url" | "cover"
  >;
};

export function mapMediaBaseInputToData({
  input,
  identifiers,
}: Props): MediaBaseData {
  return {
    url: identifiers.url,
    title: input.title,
    translatedTitle: input.translatedTitle,
    releaseDate: identifiers.releaseDate,
    releaseYear: identifiers.releaseYear,
    cover: identifiers.cover,
  };
}
