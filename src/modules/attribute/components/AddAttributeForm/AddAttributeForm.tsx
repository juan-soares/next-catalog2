"use client";

import { ATTRIBUTE_TYPES_LIST } from "@/modules/attribute/consts";

type Props = {
  currentType?: string;
};

export function AddAttributeForm({ currentType }: Props) {
  const selectedType =
    ATTRIBUTE_TYPES_LIST.find(({ code }) => code === currentType)?.code ?? "";

  return (
    <form>
      <label>
        Valor:
        <input type="text" name="label" required />
      </label>

      <label>
        Descrição:
        <input type="text" name="description" required />
      </label>

      <label>
        Tipo:
        {selectedType !== "" ? (
          <>
            <input type="hidden" name="type" value={selectedType} />

            <select value={selectedType} disabled>
              {ATTRIBUTE_TYPES_LIST.map(({ code, title }) => (
                <option key={code} value={code}>
                  {title}
                </option>
              ))}
            </select>
          </>
        ) : (
          <select name="type" required defaultValue="">
            <option value="">Selecione...</option>

            {ATTRIBUTE_TYPES_LIST.map(({ code, title }) => (
              <option key={code} value={code}>
                {title}
              </option>
            ))}
          </select>
        )}
      </label>

      <button>Adicionar</button>
    </form>
  );
}
