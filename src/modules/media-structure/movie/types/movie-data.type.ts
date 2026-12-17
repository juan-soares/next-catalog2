import type { AssetData } from "@/modules/assets/types";
import type { BaseMediaData } from "@/modules/media/types";

export type MovieData = Omit<BaseMediaData, "trailer"> & {
  trailer: AssetData;
};
