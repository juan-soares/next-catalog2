"use client";

import type { GroupedAttributesByType } from "@/modules/attribute/types";
import type { BaseMediaView } from "@/modules/media/types";

import { BaseMediaFormFields } from "@/modules/media/components";
import { AttributeCheckboxGroup } from "@/modules/attribute/components";
import { createGameAction } from "@/modules/media-structure/game/actions";
import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";

type Props = {
  medias: BaseMediaView[];
  attributes: GroupedAttributesByType;
};

export function GameForm({ attributes, medias }: Props) {
  const { mode, edition, gameplay } = attributes;
  const { state, formAction, handleClose, isModalOpen, isPending } =
    useFormFeedbackModal(createGameAction);

  return (
    <>
      <form action={formAction}>
        <BaseMediaFormFields attributes={attributes}>
          <fieldset>
            <legend>Edição</legend>

            <div>
              <label htmlFor="editionId">Edição</label>

              <select
                id="editionId"
                name="editionId"
                defaultValue={""}
                required
              >
                <option value="">Selecione...</option>

                {edition.list.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="baseEditionId">Jogo Base</label>

              <select
                id="baseEditionId"
                name="baseEditionId"
                defaultValue={""}
                required
              >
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

            <AttributeCheckboxGroup
              fieldName={mode.code}
              title={mode.title}
              list={mode.list}
            />

            <AttributeCheckboxGroup
              fieldName={gameplay.code}
              title={gameplay.title}
              list={gameplay.list}
            />
          </fieldset>
        </BaseMediaFormFields>

        <button type="submit" disabled={isPending}>
          {isPending ? "Salvando..." : "Salvar"}
        </button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
