import { model, models, Schema } from "mongoose";
import { coreMediaSchema } from "@/modules/media/core/server";
import { MOVIE_CATEGORIES_CONFIG, type MovieData } from "@/modules/media/movie";

const movieSchema = new Schema<MovieData>(
  {
    ...coreMediaSchema.obj,

    category: {
      type: String,
      enum: MOVIE_CATEGORIES_CONFIG,
      required: true,
    },

    resolutionIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "movies",
  },
);

export const MovieModel =
  models.Movie || model<MovieData>("Movie", movieSchema);
