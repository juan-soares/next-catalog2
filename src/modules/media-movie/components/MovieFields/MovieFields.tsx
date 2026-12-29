import type { AttributeView } from "@/modules/attribute/types";
import type { MovieCategoryKey } from "@/modules/media-movie/types";
import type { MediaStructureKey } from "@/modules/media/types";

import { redirect } from "next/navigation";

type Props = {
  category: MovieCategoryKey;
  structure: MediaStructureKey;
  resolutions: AttributeView[];
};

export function MovieFields({ category, structure, resolutions }: Props) {
  if (structure !== "movie") {
    console.error("A estrutura não corresponde a Movie.");
    redirect("/error");
  }

  return (
    <>
      <input type="hidden" name="structure" value="movie" required />
      <input type="hidden" name="category" value={category} required />

      <fieldset>
        <legend>Atributos Específicos</legend>

        <fieldset>
          <legend>Resoluções</legend>

          {resolutions.map(({ id, label, description }) => (
            <label key={id} title={description}>
              <input type="checkbox" name="resolutionIds" value={id} />
              {label}
            </label>
          ))}
        </fieldset>
      </fieldset>
    </>
  );
}
