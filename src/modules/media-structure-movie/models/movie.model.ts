import { Schema } from "mongoose";
import { STRUCTURES_CONFIG } from "@/modules/media-structure/configs";
import { MediaModel } from "@/modules/media/models";

export const MovieSchema = new Schema({
  category: {
    type: String,
    enum: STRUCTURES_CONFIG.movie.categories,
    required: true,
  },
});

export const MovieModel =
  MediaModel.discriminators?.movie ??
  MediaModel.discriminator("movie", MovieSchema);
