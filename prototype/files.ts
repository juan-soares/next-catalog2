import { HydratedDocument, model, models, Schema, Types } from "mongoose";
import { z } from "zod";

/*Zod Schemas*/
export const mediaBaseSchema = z.object({
  title: z.string().trim().min(1, "Informe um título."),
});

export const movieSchema = mediaBaseSchema.extend({
  structure: z.literal("movie"),
  resolutionIds: z
    .array(z.string().trim())
    .min(1, "Selecione ao menos uma opção."),
});

export const gameSchema = mediaBaseSchema.extend({
  structure: z.literal("game"),
  editionIds: z
    .array(z.string().trim())
    .min(1, "Selecione ao menos uma opção."),
});

export const mediaSchema = z.discriminatedUnion("structure", [
  movieSchema,
  gameSchema,
]);

/*Types*/
export type MediaInput = z.input<typeof mediaSchema>;
export type MediaData = z.output<typeof mediaSchema>;

export type MediaDocument = HydratedDocument<MediaData>;

export type MoviePopulated = Omit<MediaDocument, "resolutionIds"> & {
  structure: "movie";
  resolutionIds: AttributeDoc[];
};

export type GamePopulated = Omit<MediaDocument, "editionIds"> & {
  structure: "game";
  editionIds: AttributeDoc[];
};

export type MediaPopulated = MoviePopulated | GamePopulated;

/*Mongoose*/
export const mediaSchema = new Schema<MediaData>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    discriminatorKey: "structure",
    collection: "media",
  },
);

export const MediaModel = models.Media || model("Media", mediaSchema);

const movieSchema = new Schema({
  resolutionIds: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
});

export const MovieModel =
  MediaModel.discriminators?.Movie ||
  MediaModel.discriminator("Movie", movieSchema, "movie");

const gameSchema = new Schema({
  editionIds: [{ type: Schema.Types.ObjectId, ref: "Attribute" }],
});

export const GameModel =
  MediaModel.discriminators?.Game ||
  MediaModel.discriminator("Game", gameSchema, "game");

/*Repository*/
export const mediaRepository = {
  async list(): Promise<MediaDocument[]> {
    return MediaModel.find();
  },

  async createOne(data: MediaInput): Promise<MediaDocument> {
    return MediaModel.create(data);
  },

  async findOne(id: string): Promise<MediaPopulated | null> {
    const media = await MediaModel.findById(id);

    if (!media) return null;

    switch (media.structure) {
      case "movie":
        return media.populate("resolutionIds") as Promise<MoviePopulated>;

      case "game":
        return media.populate("editionIds") as Promise<GamePopulated>;
    }
  },
};
