import type {
  StructureComponentsConfig,
  StructureKey,
} from "@/modules/media-structure/types";
import { CreateMovieForm } from "@/modules/media-structure/movie/components";

export const COMPONENTS_BY_STRUCTURE_CONFIG = {
  movie: {
    create: CreateMovieForm,
  },
} satisfies Record<StructureKey, StructureComponentsConfig>;
