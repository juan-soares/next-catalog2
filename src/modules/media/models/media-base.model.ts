import { Schema, model, models } from "mongoose";
import { CATEGORY_CODE_LIST } from "@/modules/media/modules/category/config";
import { assetSchema } from "@/modules/assets/models";

const MediaSchema = new Schema(
  {
    category: {
      type: String,
      enum: CATEGORY_CODE_LIST,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    url: { type: String, required: true },

    title: { type: String, required: true },
    translatedTitle: { type: String, default: "" },
    release: { year: Number, date: Date },
    synopsis: { type: String, required: true },

    cover: {
      type: assetSchema,
      required: true,
    },

    trailer: {
      type: assetSchema,
      default: null,
    },

    attributes: {
      languageIds: [
        {
          type: Schema.Types.ObjectId,
          ref: "Attribute",
        },
      ],
      universeIds: [
        {
          type: Schema.Types.ObjectId,
          ref: "Attribute",
        },
      ],
      genreIds: [
        {
          type: Schema.Types.ObjectId,
          ref: "Attribute",
        },
      ],
      themeIds: [
        {
          type: Schema.Types.ObjectId,
          ref: "Attribute",
        },
      ],
    },

    gallery: [{ type: assetSchema }],

    mostRecentFranchiseId: {
      type: Schema.Types.ObjectId,
      ref: "Franchise",
    },
  },

  {
    timestamps: true,
    discriminatorKey: "structure",
    collection: "medias",
  },
);

export const MediaModel = models.Media || model("Media", MediaSchema);
