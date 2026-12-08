import type { FranchiseDoc } from "@/modules/franchise/types";

export type FranchisePopulatedDoc = FranchiseDoc & {
  parentFranchiseId: FranchiseDoc;
};
