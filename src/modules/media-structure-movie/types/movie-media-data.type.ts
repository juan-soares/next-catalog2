import { InferSchemaType } from "mongoose";

import { MovieSchema } from "@/modules/media-structure-movie/models";

export type MovieMediaData = InferSchemaType<typeof MovieSchema> & {
  structure: "movie";
};
