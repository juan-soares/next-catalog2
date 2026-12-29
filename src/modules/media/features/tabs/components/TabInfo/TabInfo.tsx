import type { MediaDetails } from "@/modules/media/types";

type Props = Pick<MediaDetails, "title" | "translatedTitle" | "releaseDate">;

export function TabInfo({ title, translatedTitle, releaseDate }: Props) {
  return (
    <section>
      <h2>Informações Gerais</h2>

      <dl>
        <div>
          <dt>Título</dt>
          <dd>{title}</dd>
        </div>

        <div>
          <dt>Título Traduzido</dt>
          <dd>{translatedTitle ?? "N/A"}</dd>
        </div>

        <div>
          <dt>Lançamento</dt>
          <dd>{releaseDate}</dd>
        </div>
      </dl>
    </section>
  );
}
