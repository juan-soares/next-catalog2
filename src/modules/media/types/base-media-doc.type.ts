import { HydratedDocument } from "mongoose";
import type { BaseMediaData } from "@/modules/media/types";

export type BaseMediaDoc = HydratedDocument<BaseMediaData>;
