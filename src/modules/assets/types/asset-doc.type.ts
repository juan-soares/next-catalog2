import { Types } from "mongoose";

export type AssetDoc = {
  _id: Types.ObjectId;
  fileName: string;
  size: number;
  url: string;
  mimeType: string;
};
