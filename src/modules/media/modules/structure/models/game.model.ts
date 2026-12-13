import { Schema } from "mongoose";
import { MediaBaseAttributesSchema, MediaModel } from "@/modules/media/models";

export const GameSchema = new Schema(
  {
    players: {
      min: {
        type: Number,
        required: true,
        min: 1,
      },
      max: {
        type: Number,
        required: true,
        min: 1,
      },
    },

    attributes: {
      type: new Schema(
        {
          ...MediaBaseAttributesSchema,
          editionId: {
            type: Schema.Types.ObjectId,
            ref: "Attribute",
            required: true,
          },

          gameplayIds: [
            {
              type: Schema.Types.ObjectId,
              ref: "Attribute",
            },
          ],

          modeIds: [
            {
              type: Schema.Types.ObjectId,
              ref: "Attribute",
            },
          ],
        },
        { _id: false },
      ),
      required: true,
    },
  },
  { _id: false },
);

export const GameModel =
  MediaModel.discriminators?.game ??
  MediaModel.discriminator("game", GameSchema);
