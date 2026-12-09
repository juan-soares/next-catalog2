import { model, models, Schema } from "mongoose";
import type { FranchiseDoc } from "@/modules/franchise/types";
import { assetSchema } from "@/modules/assets/models";

const franchiseSchema = new Schema<FranchiseDoc>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    banner: {
      type: assetSchema,
      required: true,
    },

    logo: {
      type: assetSchema,
      required: true,
    },

    parentFranchiseId: {
      type: Schema.Types.ObjectId,
      ref: "Franchise",
      default: null,
      index: true,
    },
  },
  {
    collection: "franchises",
    timestamps: true,
  },
);

export const FranchiseModel =
  models.Franchise ?? model<FranchiseDoc>("Franchise", franchiseSchema);
