import { HydratedDocument } from "mongoose";
import type { MovieData } from "@/modules/media-movie/types";

export type MovieDoc = HydratedDocument<MovieData>;
