import { type AttributeView } from "@/modules/attribute";
import { MovieFilters } from "@/modules/media/structures/movie/client";

type Props = {
  resolutions: AttributeView[];
};

export function MovieInputs({ resolutions }: Props) {
  return (
    <fieldset>
      <legend>Campos Específicos</legend>

      <input type="hidden" name="structure" value="movie" />
      <MovieFilters resolutions={resolutions} />
    </fieldset>
  );
}
