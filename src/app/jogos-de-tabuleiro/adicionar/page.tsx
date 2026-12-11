import { CreateGameStructureForm } from "@/modules/media/modules/structure/components";

export default async function AddBoardGamePage() {
  return (
    <div>
      <h1>Adicionar Jogo de Tabuleiro</h1>

      <CreateGameStructureForm category="board-game" />
    </div>
  );
}
