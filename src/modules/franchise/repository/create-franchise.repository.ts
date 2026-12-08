import "server-only";
import type { FranchiseDoc, FranchiseInput } from "@/modules/franchise/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FranchiseModel } from "@/modules/franchise/models";

export async function createFranchise(
  input: FranchiseInput,
): Promise<FranchiseDoc> {
  await connectToMongoDB();

  return FranchiseModel.create(input);
}
