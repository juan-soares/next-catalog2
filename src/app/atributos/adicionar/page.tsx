import { AddAttributeForm } from "@/modules/attribute/components";

type Props = {
  searchParams: Promise<{ type?: string }>;
};

export default async function AddAttributePage({ searchParams }: Props) {
  const { type } = await searchParams;

  return (
    <div>
      <h1>Adicionar Atributo</h1>

      <AddAttributeForm currentType={type} />
    </div>
  );
}
