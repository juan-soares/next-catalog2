import "server-only";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import type { AttributeData, AttributeDoc } from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";

export async function createAttribute(
  data: AttributeData,
): Promise<AttributeDoc | null> {
  await connectToMongoDB();

  return AttributeModel.create(data);
}
