import "server-only";

import { Schema } from "mongoose";

export const AssetSchema = new Schema({
  fileName: { type: String, required: true, trim: true },
  size: { type: Number, required: true, min: 0 },
  url: { type: String, required: true, trim: true },
  mimeType: { type: String, required: true, trim: true },
});
