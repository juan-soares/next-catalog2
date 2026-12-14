import { BaseMediaFormFields } from "@/modules/media/components";

export function GameForm() {
  return (
    <form>
      <BaseMediaFormFields />

      <fieldset>
        <legend>Edição</legend>

        <div>
          <label htmlFor="edition">Edição</label>

          <select id="edition" name="edition" required>
            <option value="">Selecione...</option>
          </select>
        </div>

        <div>
          <label htmlFor="baseEdition">Base</label>

          <select id="baseEdition" name="baseEdition" required>
            <option value="">Nenhum</option>
          </select>
        </div>
      </fieldset>

      <fieldset>
        <legend>Jogadores</legend>

        <div>
          <label htmlFor="playersMin">Min</label>
          <input id="playersMin" name="playersMin" type="number" min={0} />
        </div>
      </fieldset>

      <button type="submit">Salvar</button>
    </form>
  );
}
