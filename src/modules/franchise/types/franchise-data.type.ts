import type { AssetData } from "@/modules/assets/types";

export type FranchiseData = {
  slug: string;
  url: string;
  title: string;
  logo: AssetData;
  parentFranchiseId: string | null;
};
