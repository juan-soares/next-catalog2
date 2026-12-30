import type { MediaDetailsView } from "@/modules/media";

export type MediaListItemView = Pick<
  MediaDetailsView,
  "id" | "url" | "title" | "releaseYear" | "cover"
>;
