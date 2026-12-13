import z from "zod";
import { mediaBaseFieldsSchema } from "@/modules/media/schemas";

export type MediaBaseInputs = z.infer<typeof mediaBaseFieldsSchema>;
