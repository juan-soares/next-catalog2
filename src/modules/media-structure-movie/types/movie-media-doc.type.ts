import type { MediaBaseDoc } from "@/modules/media-base/types";
import { HydratedDocument } from "mongoose";
import { MovieMediaData } from "@/modules/media-structure-movie/types";

export type MovieMediaDoc = MediaBaseDoc & HydratedDocument<MovieMediaData>;
