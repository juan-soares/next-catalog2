import { Types } from "mongoose";
import type { CoreMediaData } from "@/modules/media/core";

export type MovieData = CoreMediaData & {
  resolutionIds: Types.ObjectId[];
};
