import "server-only";

import { Schema } from "mongoose";

import type { MovieData } from "@/modules/media-movie/types";
import { MOVIE_CONFIG } from "@/modules/media-movie/configs";
import { MediaModel } from "@/modules/media/models";

const MovieSchema = new Schema<MovieData>(
  {
    category: {
      type: String,
      enum: MOVIE_CONFIG.categories,
      required: true,
    },

    structure: {
      type: String,
      enum: ["movie"],
      required: true,
    },
  },
  {
    _id: false,
  },
);

export const MovieModel =
  MediaModel.discriminators?.Movie ??
  MediaModel.discriminator<MovieData>("Movie", MovieSchema, "movie");
