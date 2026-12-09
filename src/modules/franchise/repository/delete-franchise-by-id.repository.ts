import "server-only";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import type { FranchisePopulatedDoc } from "@/modules/franchise/types";
import { FranchiseModel } from "@/modules/franchise/models";

export async function deleteFranchiseById(
  id: string,
): Promise<FranchisePopulatedDoc | null> {
  await connectToMongoDB();
  return FranchiseModel.findByIdAndDelete(id).lean<FranchisePopulatedDoc>();
}
