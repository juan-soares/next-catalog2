import type { FranchiseDoc } from "@/modules/franchise/types";

export type FindFranchiseDocProps = {
  q?: string;
  sortBy?: { label?: 1 | -1 };
  filters?: {
    _id?: FranchiseDoc["_id"];
    slug?: FranchiseDoc["slug"];
    parentFranchiseId?: FranchiseDoc["parentFranchiseId"];
  };
};
