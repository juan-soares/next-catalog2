import { Schema, model, models } from "mongoose";

import type { MediaData } from "@/modules/media-old/types";

import { AssetSchema } from "@/modules/assets/models";

const MediaSchema = new Schema<MediaData>(
  {
    url: { type: String, required: true },

    title: { type: String, required: true },

    releaseDate: { type: Date, required: true },
    releaseYear: { type: Number, required: true },

    cover: {
      type: AssetSchema,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "medias",
  },
);

export const MediaModel =
  models.Media || model<MediaData>("Media", MediaSchema);
