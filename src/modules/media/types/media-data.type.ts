import { InferSchemaType } from "mongoose";
import { MediaSchema } from "@/modules/media/models";

export type MediaData = InferSchemaType<typeof MediaSchema>;
