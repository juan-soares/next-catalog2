import { Schema } from "mongoose";
import { AssetSchema } from "@/modules/assets/server";

export const coreMediaSchema = new Schema(
  {
    slug: {
      type: String,
      trim: true,
      required: [true, "O slug é obrigatório"],
    },

    url: {
      type: String,
      trim: true,
      required: [true, "A url é obrigatória"],
    },

    title: {
      type: String,
      trim: true,
      required: [true, "O título é obrigatório"],
    },

    translatedTitle: {
      type: String,
      trim: true,
      default: null,
    },

    releaseDate: {
      type: Date,
      required: [true, "A data de lançamento é obrigatória"],
    },

    synopsis: {
      type: String,
      trim: true,
      required: [true, "A sinopse é obrigatória"],
    },

    languageIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
      required: true,
    },
    genreIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
      required: true,
    },
    themeIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
      required: true,
    },

    cover: {
      type: AssetSchema,
      required: [true, "A capa é obrigatória"],
    },
  },
  {
    _id: false,
  },
);
