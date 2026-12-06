"use server";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import type {
  AttributeDoc,
  AttributeView,
  FindAttributeDocProps,
} from "@/modules/attribute/types";
import { AttributeModel } from "@/modules/attribute/models";
import { mapAttributeDocToAttributeView } from "@/modules/attribute/mappers";

export async function findAttributes({
  fields,
}: FindAttributeDocProps): Promise<AttributeView[]> {
  await connectToMongoDB();

  const docs = await AttributeModel.find({ fields }).lean<AttributeDoc[]>();

  return docs.map(mapAttributeDocToAttributeView);
}
