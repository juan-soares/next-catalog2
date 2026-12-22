import type { CategoryKey } from "@/modules/media-category/types";

import { MediaForm } from "@/modules/media/components";
import { MovieFormFields } from "@/modules/media-structure-movie/components";

type Props = {
  category: CategoryKey;
};

export function CreateMovieForm({ category }: Props) {
  return (
    <MediaForm>
      <MovieFormFields category={category} />
    </MediaForm>
  );
}
