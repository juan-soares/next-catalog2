import "server-only";
import type {
  FranchisePopulatedDoc,
  FranchiseData,
} from "@/modules/franchise/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FranchiseModel } from "@/modules/franchise/models";

export async function createFranchise(
  input: FranchiseData,
): Promise<FranchisePopulatedDoc> {
  await connectToMongoDB();

  const franchise = await FranchiseModel.create(input);

  return franchise.populate("parentFranchiseId");
}
