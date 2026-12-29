import "server-only";

import { Schema } from "mongoose";

import type { MovieData } from "@/modules/media-movie/types";
import { MOVIE_CONFIG } from "@/modules/media-movie/configs";
import { MediaBaseModel } from "@/modules/media-base/models";

const MovieSchema = new Schema<MovieData>(
  {
    category: {
      type: String,
      enum: MOVIE_CONFIG.categories,
      required: true,
    },

     resolutionIdIds: {
          type: [Schema.Types.ObjectId],
          ref: "Attribute",
          required: true,
        },
  },
  {
    _id: false,
  },
);

export const MovieModel =
  MediaBaseModel.discriminators?.Movie ??
  MediaBaseModel.discriminator<MovieData>("Movie", MovieSchema, "movie");
