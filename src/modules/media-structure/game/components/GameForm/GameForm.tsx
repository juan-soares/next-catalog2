import { BaseMediaFormFields } from "@/modules/media/components";

export function GameForm() {
  return (
    <form>
      <BaseMediaFormFields>
        <fieldset>
          <legend>Edição</legend>

          <div>
            <label htmlFor="editionId">Edição</label>

            <select id="editionId" name="editionId" required>
              <option value="">Base</option>
            </select>
          </div>

          <div>
            <label htmlFor="baseEditionId">Jogo Base</label>

            <select id="baseEditionId" name="baseEditionId" required>
              <option value="">Nenhum</option>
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
            <label>Gameplays</label>

            <div>
              <input id="" type="checkbox" name="gameplayIds" />
              <label htmlFor="1">1</label>
            </div>
          </div>
        </fieldset>
      </BaseMediaFormFields>

      <button type="submit">Salvar</button>
    </form>
  );
}
