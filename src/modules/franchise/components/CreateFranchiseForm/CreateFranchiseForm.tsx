"use client";

import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";
import { createFranchiseAction } from "@/modules/franchise/actions";
import type { FranchiseView } from "@/modules/franchise/types";

type Props = {
  franchises: FranchiseView[];
};

export function CreateFranchiseForm({ franchises }: Props) {
  const { isPending, isModalOpen, handleClose, state, formAction } =
    useFormFeedbackModal(createFranchiseAction);

  return (
    <>
      <form action={formAction}>
        <div>
          <label>
            Título:
            <input type="text" name="title" required />
          </label>
        </div>

        <div>
          <label>
            Franquia Pai:
            <select name="parentFranchiseId" defaultValue="">
              <option value="">Selecione...</option>

              {franchises.map(({ id, title }) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <label>
            Logo:
            <input type="file" name="logo" accept="image/png" required />
          </label>
        </div>

        <div>
          <label>
            Banner:
            <input type="file" name="banner" accept="image/**" required />
          </label>
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? "Enviando..." : "Enviar"}
        </button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
