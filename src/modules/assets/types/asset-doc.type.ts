import { InferSchemaType, Types } from "mongoose";
import { AssetSchema } from "@/modules/assets/models";

export type AssetDoc = InferSchemaType<typeof AssetSchema> & {
  _id: Types.ObjectId;
};
