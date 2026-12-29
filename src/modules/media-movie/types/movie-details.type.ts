import type { AttributeView } from "@/modules/attribute/types";
import type { MediaBaseDetails } from "@/modules/media-base/types";

export type MovieDetails = MediaBaseDetails & {
  resolutions: AttributeView[];
};
