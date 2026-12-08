import { PlusCircleIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getMainFranchisesView } from "@/modules/franchise/services";
import { FranchiseList } from "@/modules/franchise/components";

type Props = {
  searchParams: Promise<{ q: string }>;
};

export default async function FranchisesPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const response = await getMainFranchisesView(q);

  if (!response.ok) {
    redirect("/error");
  }

  const list = response.data;

  return (
    <div>
      <h1>Franquias</h1>

      <header>
        <form method="GET">
          <input type="search" name="q" placeholder="Pesquisar..." />

          <button type="submit">
            <SearchIcon />
          </button>
        </form>

        <Link href="/franquias/adicionar">
          <PlusCircleIcon /> Nova Franquia
        </Link>
      </header>

      <FranchiseList franchises={list} />
    </div>
  );
}
