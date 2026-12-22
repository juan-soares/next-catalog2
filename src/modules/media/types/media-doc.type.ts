import { HydratedDocument } from "mongoose";
import type { MediaData } from "@/modules/media/types";

export type MediaDoc = HydratedDocument<MediaData>;
