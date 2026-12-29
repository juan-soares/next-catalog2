import { HydratedDocument } from "mongoose";
import type { MovieData } from "@/modules/media-movie/types";
import { MediaBaseDoc } from "@/modules/media-base/types";

export type MovieDoc = MediaBaseDoc & HydratedDocument<MovieData>;
