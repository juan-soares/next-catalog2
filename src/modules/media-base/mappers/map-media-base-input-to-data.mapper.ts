import type { MediaBaseData, MediaBaseInput } from "@/modules/media-base/types";
import { Types } from "mongoose";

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

    languageIds: input.languageIds.map((id) => new Types.ObjectId(id)),
    universeIds: input.universeIds.map((id) => new Types.ObjectId(id)),
    genreIds: input.genreIds.map((id) => new Types.ObjectId(id)),
    themeIds: input.themeIds.map((id) => new Types.ObjectId(id)),

    mostRecentFranchiseId: new Types.ObjectId(input.mostRecentFranchiseId),

    acquired: input.acquired,
    consumed: input.consumed,
  };
}
