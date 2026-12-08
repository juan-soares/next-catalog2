import "server-only";
import type {
  FindFranchiseDocProps,
  FranchisePopulatedDoc,
} from "@/modules/franchise/types";
import { FranchiseModel } from "@/modules/franchise/models";

export async function findFranchise({
  filters,
}: FindFranchiseDocProps): Promise<FranchisePopulatedDoc | null> {
  return FranchiseModel.findOne(filters)
    .populate("parentFranchiseId")
    .lean<FranchisePopulatedDoc>();
}
