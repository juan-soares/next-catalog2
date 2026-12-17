import { Schema, model, models } from "mongoose";
import { assetSchema } from "@/modules/assets/models";
import { CATEGORIES_KEY_LIST } from "@/modules/media-category/configs";

const BaseMediaSchema = new Schema(
  {
    cover: {
      type: assetSchema,
      required: true,
    },

    category: {
      type: String,
      enum: CATEGORIES_KEY_LIST,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    translatedTitle: {
      type: String,
      default: null,
    },

    release: {
      date: { type: Date, required: true },
      year: { type: Number, required: true },
    },

    synopsis: {
      type: String,
      required: true,
    },

    gallery: {
      type: [assetSchema],
      default: [],
    },

    status: {
      acquired: { type: Boolean, default: false },
      consumed: { type: Boolean, default: false },
    },

    url: {
      type: String,
      required: true,
    },

    trailer: {
      type: assetSchema,
      default: null,
    },
  },
  {
    timestamps: true,
    discriminatorKey: "structure",
    collection: "medias",
  },
);

export const MediaModel = models.Media || model("Media", BaseMediaSchema);
