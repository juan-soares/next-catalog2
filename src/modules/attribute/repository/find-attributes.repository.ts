import "server-only";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import type {
  AttributeDoc,
  FindAttributeDocProps,
} from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";

export async function findAttributes({
  filters,
  sortBy = { label: 1 },
}: FindAttributeDocProps): Promise<AttributeDoc[]> {
  await connectToMongoDB();

  return AttributeModel.find({ filters })
    .collation({
      locale: "pt",
      strength: 1,
    })
    .sort(sortBy)
    .lean<AttributeDoc[]>();
}
