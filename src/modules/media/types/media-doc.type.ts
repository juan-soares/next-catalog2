import { HydratedDocument } from "mongoose";
import type { MediaData } from "@/modules/media";

export type MediaDocument = HydratedDocument<MediaData>;
