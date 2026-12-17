import { MediaModel } from "@/modules/media/models";
import { Schema } from "mongoose";

const MovieSchema = new Schema({});

export const MovieModel = MediaModel.discriminator("movie", MovieSchema);
