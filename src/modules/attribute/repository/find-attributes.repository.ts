import "server-only";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import type {
  AttributeDoc,
  FindAttributeDocProps,
} from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";

export async function findAttributes({
  fields,
  sortBy = { label: 1 },
}: FindAttributeDocProps): Promise<AttributeDoc[]> {
  await connectToMongoDB();

  return AttributeModel.find({ fields }).sort(sortBy).lean<AttributeDoc[]>();
}
