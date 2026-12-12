import type { CategoryCode } from "@/modules/media/modules/category/types";
import type { MediaView } from "@/modules/media/types/media-view";
import { MediaBaseFormFields } from "@/modules/media/components";

type Props = {
  category: Extract<CategoryCode, "board-game">;
  initialInputValues?: MediaView;
};

export function CreateGameStructureForm({
  category,
  initialInputValues,
}: Props) {
  return (
    <div>
      <form>
        <MediaBaseFormFields
          category={category}
          structure="game"
          initialInputValues={initialInputValues}
        />
      </form>

      <button>Enviar</button>
    </div>
  );
}
