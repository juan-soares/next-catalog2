import { Types } from "mongoose";
import type { MediaDocBase } from "@/modules/media/types/media-doc";
import type { CategoryCode } from "@/modules/media/modules/category/types";

export type FindMediaDocProps = {
  q?: string;
  sortBy?: { title?: 1 | -1 };
  filters?: {
    _id?: Types.ObjectId;
    slug?: MediaDocBase["slug"];
    category?: CategoryCode;
  };
};
