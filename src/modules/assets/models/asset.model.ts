import { Schema } from "mongoose";
import type { AssetDoc } from "@/modules/assets/types";

export const assetSchema = new Schema<AssetDoc>({
  fileName: { type: String, required: true, trim: true },
  size: { type: Number, required: true, min: 0 },
  url: { type: String, required: true, trim: true },
  mimeType: { type: String, required: true, trim: true },
});
