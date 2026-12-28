import type { MovieCategoryKey } from "@/modules/media-movie/types";
import type { MediaStructureKey } from "@/modules/media/types";

import { redirect } from "next/navigation";

type Props = {
  category: MovieCategoryKey;
  structure: MediaStructureKey;
};

export function MovieFields({ category, structure }: Props) {
  if (structure !== "movie") {
    console.error("A estrutura não corresponde a Movie.");
    redirect("/error");
  }

  return (
    <>
      <input type="hidden" name="structure" value="movie" required />
      <input type="hidden" name="category" value={category} required />
    </>
  );
}
