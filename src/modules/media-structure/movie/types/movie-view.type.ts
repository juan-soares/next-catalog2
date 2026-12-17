import type { AssetVideoView } from "@/modules/assets/types";
import type { BaseMediaView } from "@/modules/media/types";

export type MovieView = Omit<BaseMediaView, "trailer"> & {
  trailer: AssetVideoView;
};
