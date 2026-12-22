import { InferSchemaType } from "mongoose";
import { MediaSchema } from "@/modules/media/models";

import type { MovieMediaData } from "@/modules/media-structure-movie/types";

export type MediaData = Omit<
  InferSchemaType<typeof MediaSchema>,
  "createdAt" | "updatedAt"
> &
  MovieMediaData;
