import { BaseMediaFormFields } from "@/modules/media/components";

export function GameForm() {
  return (
    <form>
      <BaseMediaFormFields />

      <button type="submit">Salvar</button>
    </form>
  );
}
