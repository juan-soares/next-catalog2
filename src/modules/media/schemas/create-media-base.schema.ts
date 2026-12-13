import { mediaBaseFieldsSchema } from "@/modules/media/schemas";
import { assetImageSchema, assetVideoSchema } from "@/modules/assets/schemas";

export const createMediaBaseSchema = mediaBaseFieldsSchema.extend({
  cover: assetImageSchema,
  trailer: assetVideoSchema,
});
