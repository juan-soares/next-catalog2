import type { AssetData } from "@/modules/assets/types";

export type FranchiseData = {
  slug: string;
  url: string;
  title: string;
  banner: AssetData;
  logo: AssetData;
  parentFranchiseId: string | null;
};
