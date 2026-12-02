import { getMediasViewByCategory } from "@/modules/media/services";
import { MediaList } from "@/modules/media/components";
import Link from "next/link";

export default async function AnimePage() {
  const animes = await getMediasViewByCategory("anime");

  return (
    <div>
      <h1>Animes</h1>

      <Link href="/animes/adicionar">Adicionar</Link>

      <MediaList medias={animes} />
    </div>
  );
}
