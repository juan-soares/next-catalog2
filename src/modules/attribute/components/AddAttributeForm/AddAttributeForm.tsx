"use client";

import { useFormFeedbackModal } from "@/shared/hooks";
import { ATTRIBUTE_TYPES_LIST } from "@/modules/attribute/consts";
import { createAttributeAction } from "@/modules/attribute/actions";
import { FeedbackModal } from "@/shared/components";

type Props = {
  currentType?: string;
};

export function AddAttributeForm({ currentType }: Props) {
  const selectedType =
    ATTRIBUTE_TYPES_LIST.find(({ code }) => code === currentType)?.code ?? "";
  const { formAction, isPending, isModalOpen, state, handleClose } =
    useFormFeedbackModal(createAttributeAction);

  return (
    <>
      <form action={formAction}>
        <label>
          Valor:
          <input type="text" name="label" required />
        </label>

        <label>
          Descrição:
          <input type="text" name="description" required />
        </label>

        <label>
          Tipo:
          {selectedType !== "" ? (
            <>
              <input type="hidden" name="type" value={selectedType} />

              <select defaultValue={selectedType} disabled>
                {ATTRIBUTE_TYPES_LIST.map(({ code, title }) => (
                  <option key={code} value={code}>
                    {title}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <select name="type" required defaultValue="">
              <option value="">Selecione...</option>

              {ATTRIBUTE_TYPES_LIST.map(({ code, title }) => (
                <option key={code} value={code}>
                  {title}
                </option>
              ))}
            </select>
          )}
        </label>

        <button type="submit" disabled={isPending}>
          {isPending ? "Carregando..." : "Adicionar"}
        </button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
