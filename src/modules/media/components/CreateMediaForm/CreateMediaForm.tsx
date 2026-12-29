import type { CategoryConfig } from "@/modules/category/types";

import { Form } from "@/shared/components";
import { MediaBaseFields } from "@/modules/media-base/components";
import { createMediaAction } from "@/modules/media/actions";
import { MEDIA_STRUCTURES_CONFIG } from "@/modules/media/configs";
import { FranchiseView } from "@/modules/franchise/types";
import { AttributeView } from "@/modules/attribute/types";

type Props = {
  categoryKey: CategoryConfig["key"];
  structure: CategoryConfig["structure"];
  attributes: AttributeView[];
  franchises: FranchiseView[];
};

export function CreateMediaForm({
  categoryKey,
  structure,
  attributes,
  franchises,
}: Props) {
  const StructureFields = MEDIA_STRUCTURES_CONFIG[structure].fields;

  const languages = attributes.filter(({ type }) => type === "language");
  const universes = attributes.filter(({ type }) => type === "universe");
  const genres = attributes.filter(({ type }) => type === "genre");
  const themes = attributes.filter(({ type }) => type === "theme");
  const resolutions = attributes.filter(({ type }) => type === "resolution");

  return (
    <Form action={createMediaAction}>
      <MediaBaseFields
        languages={languages}
        universes={universes}
        genres={genres}
        themes={themes}
        franchises={franchises}
      />
      <StructureFields
        category={categoryKey}
        structure={structure}
        resolutions={resolutions}
      />
    </Form>
  );
}
