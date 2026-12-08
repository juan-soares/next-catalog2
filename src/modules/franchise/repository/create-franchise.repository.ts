import "server-only";
import type { FranchiseDoc, FranchiseData } from "@/modules/franchise/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FranchiseModel } from "@/modules/franchise/models";

export async function createFranchise(
  input: FranchiseData,
): Promise<FranchiseDoc> {
  await connectToMongoDB();

  return FranchiseModel.create(input);
}
