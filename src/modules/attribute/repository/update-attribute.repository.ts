import "server-only";
import type { AttributeDoc, AttributeView } from "@/modules/attribute/types";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import { AttributeModel } from "@/modules/attribute/models";

export async function updateAttribute(
  data: AttributeView,
): Promise<AttributeDoc | null> {
  await connectToMongoDB();

  return AttributeModel.findByIdAndUpdate(data.id, data);
}
