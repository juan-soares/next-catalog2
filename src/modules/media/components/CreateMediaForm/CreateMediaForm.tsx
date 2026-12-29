import type { CategoryConfig } from "@/modules/category/types";

import { Form } from "@/shared/components";
import { MediaBaseFields } from "@/modules/media-base/components";
import { createMediaAction } from "@/modules/media/actions";
import { MEDIA_STRUCTURES_CONFIG } from "@/modules/media/configs";

type Props = {
  categoryKey: CategoryConfig["key"];
  structure: CategoryConfig["structure"];
};

export function CreateMediaForm({ categoryKey, structure }: Props) {
  const StructureFields = MEDIA_STRUCTURES_CONFIG[structure].fields;

  return (
    <Form action={createMediaAction}>
      <MediaBaseFields />
      <StructureFields category={categoryKey} structure={structure} />
    </Form>
  );
}
