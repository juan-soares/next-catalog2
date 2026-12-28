import type { StructureKey } from "@/modules/media-structure/types";

import { Form } from "@/shared/components";
import { createMediaAction } from "@/modules/media/actions";

type Props = {
  structure: StructureKey;
};

export function CreateMediaForm({ structure }: Props) {
  return (
    <Form action={createMediaAction}>
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título</label>
          <input type="text" id="title" name="title" required />
        </div>

        <div>
          <label htmlFor="releaseDate">Lançamento</label>
          <input type="date" id="releaseDate" name="releaseDate" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Recursos</legend>

        <div>
          <label htmlFor="cover">Capa</label>
          <input
            type="file"
            id="cover"
            name="cover"
            accept="image/jpeg"
            required
          />
        </div>
      </fieldset>
    </Form>
  );
}
