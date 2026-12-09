import Link from "next/link";

import { MediaList } from "@/modules/media/components";
import { redirect } from "next/navigation";
import { getMediaViewByCategory } from "@/modules/media/services";

export default async function BoardGamePage() {
  const response = await getMediaViewByCategory("board-game");

  if (!response.ok) {
    redirect("error");
  }

  const list = response.data;

  return (
    <div>
      <h1>Jogos de Tabuleiro</h1>

      <Link href="/jogos-de-tabuleiro/adicionar">Adicionar</Link>

      <MediaList medias={list} />
    </div>
  );
}
