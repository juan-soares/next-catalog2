import type {
  MediaView,
  MediaViewAttributes,
  MediaViewFranchise,
} from "@/modules/media/types";
import { CreateMediaForm } from "@/modules/media/components";

export default async function AddAnimePage() {
  const attributes: MediaViewAttributes = {
    languages: [],
    genres: [],
    universes: [],
    themes: [],
  };
  const medias: MediaView[] = [];
  const franchises: MediaViewFranchise[] = [];

  return (
    <div>
      <h1>Adicionar Anime</h1>

      <CreateMediaForm
        attributes={attributes}
        medias={medias}
        franchises={franchises}
      />
    </div>
  );
}
