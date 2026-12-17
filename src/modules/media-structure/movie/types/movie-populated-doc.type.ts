import { HydratedDocument } from "mongoose";

import type { MovieData } from "@/modules/media-structure/movie/types";

export type MoviePopulatedDoc = HydratedDocument<MovieData>;
