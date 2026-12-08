"use client";

import type { AttributeView } from "@/modules/attribute/types";
import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";
import { editAttributeAction } from "@/modules/attribute/actions";

export function EditAttributeForm({
  id,
  type,
  label,
  description,
}: AttributeView) {
  const { formAction, isPending, state, handleClose, isModalOpen } =
    useFormFeedbackModal(editAttributeAction);

  return (
    <>
      <form action={formAction}>
        <input type="hidden" name="id" value={id} required />
        <input type="hidden" name="type" value={type} required />

        <label>
          Valor:
          <input type="text" name="label" defaultValue={label} required />
        </label>

        <label>
          Descrição:
          <input
            type="text"
            name="description"
            defaultValue={description}
            required
          />
        </label>

        <button type="submit">{isPending ? "Carregando" : "Salvar"}</button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
