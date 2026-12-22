import { InferSchemaType } from "mongoose";
import { AssetSchema } from "@/modules/assets/models";

export type AssetData = InferSchemaType<typeof AssetSchema>;
