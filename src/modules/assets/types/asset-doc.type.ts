import { HydratedDocument } from "mongoose";
import type { AssetData } from "@/modules/assets/types";

export type AssetDoc = HydratedDocument<AssetData>;
