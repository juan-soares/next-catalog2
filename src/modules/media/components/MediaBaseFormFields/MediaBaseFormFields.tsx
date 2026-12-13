import { redirect } from "next/navigation";

import type { MediaViewBase } from "@/modules/media/types/media-view";
import type { StructureCode } from "@/modules/media/modules/structure/types";
import type { CategoryCode } from "@/modules/media/modules/category/types";

import { getAllFranchisesView } from "@/modules/franchise/services";
import { getAttributesViewGroupedByType } from "@/modules/attribute/services";

type Props = {
  category: CategoryCode;
  structure: StructureCode;
  initialInputValues?: MediaViewBase;
};

export async function MediaBaseFormFields({
  category,
  structure,
  initialInputValues,
}: Props) {
  const aResponse = await getAttributesViewGroupedByType(structure);
  const fResponse = await getAllFranchisesView();

  if (!aResponse.ok || !fResponse.ok) {
    redirect("/error");
  }

  const attributeGroups = aResponse.data;
  const franchises = fResponse.data;

  return (
    <>
      <input type="hidden" name="category" value={category} required />

      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título:</label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={initialInputValues?.title ?? ""}
            required
          />
        </div>

        <div>
          <label htmlFor="translatedTitle">Título Traduzido:</label>
          <input
            id="translatedTitle"
            type="text"
            name="translatedTitle"
            defaultValue={initialInputValues?.translatedTitle ?? ""}
          />
        </div>

        <div>
          <label htmlFor="release">Lançamento:</label>
          <input
            id="release"
            type="date"
            name="release"
            defaultValue={initialInputValues?.release.date ?? ""}
            required
          />
        </div>

        <div>
          <label htmlFor="synopsis">Sinopse:</label>
          <textarea
            id="synopsis"
            name="synopsis"
            defaultValue={initialInputValues?.synopsis ?? ""}
            required
          />
        </div>
      </fieldset>

      {!initialInputValues && (
        <fieldset>
          <legend>Recursos</legend>

          <div>
            <label htmlFor="cover">Capa:</label>
            <input
              id="cover"
              type="file"
              name="cover"
              accept="image/jpg"
              required
            />
          </div>

          <div>
            <label htmlFor="trailer">Trailer:</label>
            <input id="trailer" type="file" name="trailer" accept="video/**" />
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>Atributos</legend>

        {attributeGroups.map(({ code, title, list }) => (
          <div key={code}>
            <label>{title}</label>

            {list.map(({ id, label }) => (
              <div key={id}>
                <label>
                  <input type="checkbox" name="languageIds" value={id} />
                  {label}
                </label>
              </div>
            ))}
          </div>
        ))}
      </fieldset>

      <fieldset>
        <legend>Franquia</legend>

        <label htmlFor="mostRecentFranchise">Mais recente:</label>
        <select
          name="mostRecentFranchise"
          defaultValue={initialInputValues?.franchises.main.id ?? ""}
          required
        >
          <option value="" hidden>
            Selecione...
          </option>

          {franchises.map(({ id, title }) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </fieldset>
    </>
  );
}
