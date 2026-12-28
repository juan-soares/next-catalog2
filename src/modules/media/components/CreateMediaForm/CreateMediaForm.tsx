import type { CategoryConfig } from "@/modules/category/types";

import { Form } from "@/shared/components";
import { MediaBaseFields } from "@/modules/media-base/components";
import { createMediaAction } from "@/modules/media/actions";

type Props = Pick<CategoryConfig, "key" | "structure">;

export function CreateMediaForm({ key, structure }: Props) {
  return (
    <Form action={createMediaAction}>
      <MediaBaseFields />
    </Form>
  );
}
