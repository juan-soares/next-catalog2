import type { AttributeView } from "@/modules/attribute";
import type { FranchiseView } from "@/modules/franchise";
import type { CategoryConfig, CategoryKey } from "@/modules/category";

import { Form } from "@/shared/components";
import { MediaBaseInputs } from "@/modules/media/structures/base/client";
import { MovieInputs } from "@/modules/media/structures/movie/client";
import { createMediaAction } from "@/modules/media/client";

type Props = {
  category: CategoryConfig;
  attributes: AttributeView[];
  franchises: FranchiseView[];
};

export function CreateMediaForm({ category, attributes, franchises }: Props) {
  const languages = attributes.filter(({ type }) => type === "language");
  const universes = attributes.filter(({ type }) => type === "universe");
  const genres = attributes.filter(({ type }) => type === "genre");
  const themes = attributes.filter(({ type }) => type === "theme");
  const resolutions = attributes.filter(({ type }) => type === "resolution");

  return (
    <Form action={createMediaAction}>
      <input type="hidden" name="category" value={category.key} required />

      <MediaBaseInputs
        languages={languages}
        universes={universes}
        genres={genres}
        themes={themes}
        franchises={franchises}
      />

      {category.structure === "movie" && (
        <MovieInputs resolutions={resolutions} />
      )}
    </Form>
  );
}
