import "server-only";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import type { AttributeDoc } from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";

export async function deleteAttributeById(
  id: string,
): Promise<AttributeDoc | null> {
  await connectToMongoDB();
  return AttributeModel.findByIdAndDelete(id).lean<AttributeDoc>();
}
