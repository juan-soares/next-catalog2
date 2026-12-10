import "server-only";
import type {
  FranchiseDoc,
  FranchisePopulatedDoc,
} from "@/modules/franchise/types";
import { FranchiseModel } from "@/modules/franchise/models";
import { Types } from "mongoose";

export async function findFranchiseAncestors(
  id: string,
): Promise<FranchisePopulatedDoc[]> {
  if (!Types.ObjectId.isValid(id)) {
    return [];
  }

  const docs = await FranchiseModel.aggregate<FranchiseDoc[]>([
    {
      $match: {
        _id: new Types.ObjectId(id),
      },
    },
    {
      $graphLookup: {
        from: FranchiseModel.collection.name,
        startWith: "$parentFranchiseId",
        connectFromField: "parentFranchiseId",
        connectToField: "_id",
        as: "ancestors",
      },
    },
    {
      $unwind: "$ancestors",
    },
    {
      $replaceRoot: {
        newRoot: "$ancestors",
      },
    },
  ]);

  return FranchiseModel.populate(docs, {
    path: "parentFranchiseId",
  });
}
