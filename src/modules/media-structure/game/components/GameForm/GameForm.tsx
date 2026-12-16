import type { GroupedAttributesByType } from "@/modules/attribute/types";
import type { BaseMediaView } from "@/modules/media/types";

import { BaseMediaFormFields } from "@/modules/media/components";

type Props = {
  medias: BaseMediaView[];
} & Pick<GroupedAttributesByType, "edition" | "mode" | "gameplay">;

export function GameForm({ medias, edition, mode, gameplay }: Props) {
  return (
    <form>
      <BaseMediaFormFields>
        <fieldset>
          <legend>Edição</legend>

          <div>
            <label htmlFor="editionId">Edição</label>

            <select id="editionId" name="editionId" required>
              <option value="">Base</option>

              {edition.list.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="baseEditionId">Jogo Base</label>

            <select id="baseEditionId" name="baseEditionId" required>
              <option value="">Nenhum</option>

              {medias.map(({ id, title }) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Jogadores</legend>

          <div>
            <label htmlFor="playersMin">Min</label>
            <input
              id="playersMin"
              name="playersMin"
              type="number"
              min={1}
              defaultValue={1}
              required
            />
          </div>

          <div>
            <label htmlFor="playersMax">Max</label>
            <input
              id="playersMax"
              name="playersMax"
              type="number"
              min={1}
              defaultValue={1}
              required
            />
          </div>

          <div>
            <label htmlFor="modeIds">Modos</label>

            <select id="modeIds" name="modeIds" required>
              <option value="">Selecione...</option>

              {mode.list.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Gameplays</label>

            {gameplay.list.map(({ id, label }) => (
              <div key={id}>
                <input id={id} type="checkbox" name="gameplayIds" />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}
          </div>
        </fieldset>
      </BaseMediaFormFields>

      <button type="submit">Salvar</button>
    </form>
  );
}
