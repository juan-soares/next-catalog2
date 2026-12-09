import { HydratedDocument, Types } from "mongoose";
import type { AssetDoc } from "@/modules/assets/types";

export type FranchiseDoc = HydratedDocument<{
  slug: string;
  url: string;
  title: string;
  banner: AssetDoc;
  logo: AssetDoc;
  parentFranchiseId: Types.ObjectId | null;
}>;
