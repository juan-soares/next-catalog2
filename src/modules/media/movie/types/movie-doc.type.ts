import { HydratedDocument } from "mongoose";
import type { MovieData } from "@/modules/media/movie";
import type { AttributeDoc } from "@/modules/attribute";
import type { CategoryKey } from "@/modules/category";

export type MovieDoc = HydratedDocument<MovieData>;

export type MoviePopulated = Omit<MovieDoc, "resolutionIds"> & {
  resolutionIds: AttributeDoc[];
};

export type FindMovieDocProps = {
  search?: string;
  filters?: {
    category?: CategoryKey;
  };
};
