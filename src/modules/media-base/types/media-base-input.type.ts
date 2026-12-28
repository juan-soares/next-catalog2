import z from "zod";
import { mediaBaseInputsSchema } from "@/modules/media-base/schemas";

export type MediaBaseInput = z.infer<typeof mediaBaseInputsSchema>;
