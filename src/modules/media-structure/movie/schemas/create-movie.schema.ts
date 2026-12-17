import { baseMediaFieldsSchema } from "@/modules/media/schemas";
import { assetVideoSchema } from "@/modules/assets/schemas";

export const createMovieSchema = baseMediaFieldsSchema.extend({
  trailer: assetVideoSchema,
});
