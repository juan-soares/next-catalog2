import type { MediaDoc, MediaListItemView } from "@/modules/media/types";

export function mapMediaDocToMediaListItem(doc: MediaDoc): MediaListItemView {
  return {
    id: "",
    url: "",
    release: {
      date: "",
      year: 0,
    },
    title: "",
    cover: {
      id: "",
      alt: "",
      src: "",
    },
  };
}
