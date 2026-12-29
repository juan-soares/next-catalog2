import { HydratedDocument } from "mongoose";
import type { MediaBaseData } from "@/modules/media-base/types";

export type MediaBaseDoc = HydratedDocument<MediaBaseData>;
