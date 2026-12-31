import { Types } from "mongoose";
import type { CoreMediaData } from "@/modules/media/core";
import type { MovieCategoriesKey } from "./movie-categories-key.type";

export type MovieData = CoreMediaData & {
  category: MovieCategoriesKey;
  resolutionIds: Types.ObjectId[];
};
