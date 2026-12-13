import { Schema } from "mongoose";

export const MediaBaseAttributesSchema = new Schema(
  {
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
  { _id: false },
);
