import type { AttributeView } from "@/modules/attribute";
import type { FranchiseView } from "@/modules/franchise";

import { Form } from "@/shared/components";
import { MediaBaseInputs } from "@/modules/media/structures/base/client";
import { MovieInputs } from "@/modules/media/structures/movie/client";
import { createMediaAction } from "@/modules/media/client";

type Props = {
  attributes: AttributeView[];
  franchises: FranchiseView[];
};

export function CreateMediaForm({ attributes, franchises }: Props) {
  const resolutions = attributes.filter(({ type }) => type === "resolution");

  return (
    <Form action={createMediaAction}>
      <MediaBaseInputs franchises={franchises} />
      <MovieInputs resolutions={resolutions} />
    </Form>
  );
}
