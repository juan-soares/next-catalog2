import { Schema } from "mongoose";

export const ReleaseSchema = new Schema(
  {
    date: { type: Date, required: true },
    year: { type: Number, required: true },
  },
  { _id: false },
);
