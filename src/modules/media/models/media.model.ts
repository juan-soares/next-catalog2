import "server-only";

import { model, models, Schema } from "mongoose";

import type { MediaData } from "@/modules/media/types";

import { AssetSchema } from "@/modules/assets/models";

export const MediaSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    translatedTitle: {
      type: String,
      trim: true,
      default: null,
      required: true,
    },
    release: {
      date: { type: Date, required: true },
      year: { type: Number, required: true },
      required: true,
    },
    synopsis: { type: String, required: true },

    cover: { type: AssetSchema, required: true },
  },

  {
    timestamps: true,
    discriminatorKey: "structure",
    collection: "medias",
  },
);

export const MediaModel =
  models.Media ?? model<MediaData>("Media", MediaSchema);
