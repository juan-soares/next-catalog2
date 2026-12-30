import { type AttributeView } from "@/modules/attribute";
import { MovieFilters } from "@/modules/media/structures/movie/client";

type Props = {
  resolutions: AttributeView[];
};

export function MovieInputs({ resolutions }: Props) {
  return (
    <fieldset>
      <legend>Campos Específicos</legend>

      <MovieFilters resolutions={resolutions} />
    </fieldset>
  );
}
