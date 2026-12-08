import { notFound, redirect } from "next/navigation";
import { getAttributeViewById } from "@/modules/attribute/services";
import { EditAttributeForm } from "@/modules/attribute/components";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditAttribute({ params }: Props) {
  const { id } = await params;

  if (!id) {
    redirect("/atributos");
  }

  const attributeResponse = await getAttributeViewById(id);

  if (!attributeResponse.ok) {
    notFound();
  }

  return (
    <div>
      <h1>Editar Atributo</h1>

      <EditAttributeForm {...attributeResponse.data} />
    </div>
  );
}
