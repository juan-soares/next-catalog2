import { AttributeTypeManagement } from "@/modules/attribute/components";
import { ATTRIBUTE_TYPES_CODE_LIST } from "@/modules/attribute/config";

export default async function AttributesPage() {
  return (
    <div>
      <h1>Atributos</h1>

      {ATTRIBUTE_TYPES_CODE_LIST.map((code) => (
        <AttributeTypeManagement key={code} type={code} />
      ))}
    </div>
  );
}
