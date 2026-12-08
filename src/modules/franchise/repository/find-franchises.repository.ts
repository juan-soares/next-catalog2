import "server-only";
import type {
  FindFranchiseDocProps,
  FranchisePopulatedDoc,
} from "@/modules/franchise/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FranchiseModel } from "@/modules/franchise/models";

export async function findFranchises({
  filters,
  sortBy = { label: 1 },
}: FindFranchiseDocProps): Promise<FranchisePopulatedDoc[]> {
  await connectToMongoDB();

  return FranchiseModel.find(filters)
    .sort(sortBy)
    .populate("parentFranchiseId")
    .lean<FranchisePopulatedDoc[]>();
}
