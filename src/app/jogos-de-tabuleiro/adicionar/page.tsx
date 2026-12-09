import type {
  MediaView,
  MediaViewAttributes,
  MediaViewFranchise,
} from "@/modules/[old]/media/types";
import { CreateEpisodicMediaForm } from "@/modules/media-category-structure/components";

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

      <CreateEpisodicMediaForm
        categoryCode="anime"
        attributes={attributes}
        medias={medias}
        franchises={franchises}
      />
    </div>
  );
}
