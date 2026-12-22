import type { MediaView } from "@/modules/media/types";

export type MediaListItemView = Pick<
  MediaView,
  "id" | "url" | "title" | "release" | "cover"
>;
