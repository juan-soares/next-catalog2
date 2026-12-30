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
  const resolutions = attributes.filter(({ type }) => type === "resolution");

  return (
    <Form action={createMediaAction}>
      <input type="hidden" name="category" value={category.key} required />

      <MediaBaseInputs franchises={franchises} />

      {category.structure === "movie" && (
        <MovieInputs resolutions={resolutions} />
      )}
    </Form>
  );
}
