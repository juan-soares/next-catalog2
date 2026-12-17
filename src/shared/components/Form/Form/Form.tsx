"use client";

import React from "react";

import type { ActionResponse } from "@/shared/types";

import { FeedbackModal } from "@/shared/components";
import { useFormFeedbackModal } from "@/shared/hooks";

type Props = {
  action: (
    formState: ActionResponse,
    formData: FormData,
  ) => Promise<ActionResponse>;
  children: React.ReactNode;
};

export function Form({ action, children }: Props) {
  const { formAction, isModalOpen, state, handleClose, isPending } =
    useFormFeedbackModal(action);

  return (
    <>
      <form action={formAction}>
        {children}

        <button type="submit" disabled={isPending}>
          {isPending ? "Salvando" : "Salvar"}
        </button>
      </form>

      {isModalOpen && <FeedbackModal status={state} onClose={handleClose} />}
    </>
  );
}
