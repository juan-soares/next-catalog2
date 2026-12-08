import "server-only";
import type {
  FindFranchiseDocProps,
  FranchiseDoc,
} from "@/modules/franchise/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FranchiseModel } from "@/modules/franchise/models";

export async function findFranchises({
  filters,
  sortBy = { label: 1 },
}: FindFranchiseDocProps): Promise<FranchiseDoc[]> {
  await connectToMongoDB();

  return FranchiseModel.find(filters).sort(sortBy).lean<FranchiseDoc[]>();
}
