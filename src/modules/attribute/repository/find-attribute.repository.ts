import "server-only";
import { connectToMongoDB } from "@/shared/libs/mongoose";
import type {
  AttributeDoc,
  FindAttributeDocProps,
} from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";

export async function findAttribute({
  filters,
}: FindAttributeDocProps): Promise<AttributeDoc | null> {
  await connectToMongoDB();

  return AttributeModel.findOne(filters).lean<AttributeDoc>();
}
