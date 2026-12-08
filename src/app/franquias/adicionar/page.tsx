import { CreateFranchiseForm } from "@/modules/franchise/components";
import { getAllFranchisesView } from "@/modules/franchise/services";
import { redirect } from "next/navigation";

export default async function AddFranchisePage() {
  const response = await getAllFranchisesView();

  if (!response.ok) {
    redirect("/error");
  }

  const list = response.data;

  return (
    <div>
      <h1>Adicionar Franquia</h1>

      <CreateFranchiseForm franchises={list} />
    </div>
  );
}
