import type { FranchiseDoc } from "@/modules/franchise/types";

export type FranchisePopulatedDoc = Omit<FranchiseDoc, "parentFranchiseId"> & {
  parentFranchiseId: Pick<FranchiseDoc, "_id" | "title" | "url"> | null;
};
