import { redirect } from "next/navigation";
import { AttributesManagementByType } from "@/modules/attribute/components";
import { ATTRIBUTE_TYPES_CODE_LIST } from "@/modules/attribute/config";
import { getAttributeListView } from "@/modules/attribute/services";

export default async function AttributesPage() {
  const response = await getAttributeListView();

  if (!response.ok) {
    redirect("/error");
  }

  const attributes = response.data;

  return (
    <div>
      <h1>Atributos</h1>

      {ATTRIBUTE_TYPES_CODE_LIST.map((code) => {
        const records = attributes.filter(({ type }) => type === code);

        return (
          <AttributesManagementByType
            key={code}
            type={code}
            records={records}
          />
        );
      })}
    </div>
  );
}
