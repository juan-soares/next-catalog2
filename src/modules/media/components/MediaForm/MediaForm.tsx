"use client";

import { useFormFeedbackModal } from "@/shared/hooks";
import { Loader2Icon } from "lucide-react";
import { FeedbackModal } from "@/shared/components";
import { createMediaAction } from "@/modules/media/actions";

type Props = {
  children: React.ReactNode;
};

export function MediaForm({ children }: Props) {
  const { state, isPending, formAction, isModalOpen, handleClose } =
    useFormFeedbackModal(createMediaAction);

  return (
    <>
      <form action={formAction}>
        <fieldset>
          <legend>Informações Gerais</legend>

          <div>
            <label htmlFor="title">Título</label>
            <input id="title" type="text" name="title" required />
          </div>

          <div>
            <label htmlFor="translatedTitle">Título Traduzido</label>
            <input
              id="translatedTitle"
              type="text"
              name="translatedTitle"
              required
            />
          </div>

          <div>
            <label htmlFor="releaseDate">Lançamento</label>
            <input id="releaseDate" type="date" name="releaseDate" required />
          </div>

          <div>
            <label htmlFor="synopsis">Sinopse</label>
            <textarea id="synopsis" name="synopsis" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>Recursos</legend>

          <div>
            <label htmlFor="cover">Capa</label>
            <input
              id="cover"
              type="file"
              name="cover"
              accept="image/jpeg"
              required
            />
          </div>
        </fieldset>

        {children}

        <button type="submit" disabled={isPending}>
          {isPending ? <Loader2Icon /> : "Salvar"}
        </button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
