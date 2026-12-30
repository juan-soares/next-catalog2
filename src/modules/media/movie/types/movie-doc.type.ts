import { HydratedDocument } from "mongoose";
import type { MovieData } from "@/modules/media/movie";
import { AttributeDoc } from "@/modules/attribute";

export type MovieDoc = HydratedDocument<MovieData>;

export type MoviePopulated = Omit<MovieDoc, "resolutionIds"> & {
  resolutionIds: AttributeDoc[];
};
