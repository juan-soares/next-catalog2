import { model, models, Schema } from "mongoose";
import type { Attribute } from "@/modules/attribute/types";
import { ATTRIBUTE_TYPES_CODE_LIST } from "@/modules/attribute/config";

const attributeSchema = new Schema<Attribute>(
  {
    type: {
      type: String,
      required: true,
      enum: ATTRIBUTE_TYPES_CODE_LIST,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },

  {
    collection: "attributes",
    timestamps: true,
  },
);

export const AttributeModel =
  models.Attribute || model<Attribute>("Attribute", attributeSchema);
