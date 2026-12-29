import "server-only";

import type { MediaBaseData } from "@/modules/media-base/types";

import { Schema, model, models } from "mongoose";
import { AssetSchema } from "@/modules/assets/models";

const MediaBaseSchema = new Schema<MediaBaseData>(
  {
    slug: { type: String, required: true },
    url: { type: String, required: true },

    title: { type: String, required: true },
    translatedTitle: { type: String, default: null },
    synopsis: { type: String, required: true },

    releaseDate: { type: Date, required: true },
    releaseYear: { type: Number, required: true },

    cover: { type: AssetSchema, required: true },
    trailer: { type: AssetSchema, default: null },
  },
  {
    timestamps: true,
    collection: "medias",
    discriminatorKey: "structure",
  },
);

export const MediaBaseModel =
  models.Media || model<MediaBaseData>("Media", MediaBaseSchema);
