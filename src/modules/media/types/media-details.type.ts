import type { AssetVideoView } from "@/modules/assets/types";
import type { MediaListItem } from "@/modules/media/types";

export type MediaDetails = MediaListItem & {
  trailer: AssetVideoView | null;
  synopsis: string;
};
