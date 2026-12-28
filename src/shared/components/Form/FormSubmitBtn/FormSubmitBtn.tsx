"use client";

import { LoaderCircleIcon } from "lucide-react";

type Props = {
  isPending: boolean;
};

export function FormSubmitBtn({ isPending = false }: Props) {
  const handleConfirm = (event: React.MouseEvent<HTMLButtonElement>) => {
    const confirmed = window.confirm("Deseja salvar?");

    if (!confirmed) {
      event.preventDefault();
    }
  };

  return (
    <button type="submit" disabled={isPending} onClick={handleConfirm}>
      {isPending ? <LoaderCircleIcon /> : "Salvar"}
    </button>
  );
}
