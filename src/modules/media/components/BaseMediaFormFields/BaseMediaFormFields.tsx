import { ReactNode } from "react";
import type { GroupedAttributesByType } from "@/modules/attribute/types";
import { AttributeCheckboxGroup } from "@/modules/attribute/components";

type Props = {
  children: ReactNode;
  attributes: GroupedAttributesByType;
};

export function BaseMediaFormFields({ children, attributes }: Props) {
  const { universe, genre, language, theme } = attributes;

  return (
    <>
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título</label>
          <input id="title" type="text" name="title" required />
        </div>

        <div>
          <label htmlFor="translatedTitle">Título Traduzido</label>
          <input id="translatedTitle" type="text" name="translatedTitle" />
        </div>

        <div>
          <label htmlFor="release">Lançamento</label>
          <input id="release" type="date" name="release" required />
        </div>

        <div>
          <label htmlFor="synopsis">Sinopse</label>
          <textarea id="synopsis" name="synopsis" required />
        </div>
      </fieldset>

      {children}

      <fieldset>
        <legend>Recursos</legend>

        <div>
          <label htmlFor="cover">Capa</label>
          <input
            id="cover"
            type="file"
            name="cover"
            accept="image/jpeg"
            required
          />
        </div>

        <div>
          <label htmlFor="trailer">Trailer</label>
          <input id="trailer" type="file" name="trailer" accept="video/*" />
        </div>

        <div>
          <label htmlFor="gallery">Galeria</label>
          <input
            id="gallery"
            type="file"
            name="gallery"
            accept="image/*"
            multiple
          />
        </div>

        <fieldset>
          <legend>Arquivos</legend>

          <div>
            <label htmlFor="fileName">Título</label>
            <input type="file" name="fileName" />
          </div>
        </fieldset>
      </fieldset>

      <fieldset>
        <legend>Atributos</legend>

        <AttributeCheckboxGroup
          fieldName={universe.code}
          title={universe.title}
          list={universe.list}
        />

        <AttributeCheckboxGroup
          fieldName={language.code}
          title={language.title}
          list={language.list}
        />

        <AttributeCheckboxGroup
          fieldName={genre.code}
          title={genre.title}
          list={genre.list}
        />

        <AttributeCheckboxGroup
          fieldName={theme.code}
          title={theme.title}
          list={theme.list}
        />
      </fieldset>

      <fieldset>
        <legend>Continuidade</legend>

        <div>
          <label htmlFor="sequelMediaId">Sequência de:</label>
          <select id="sequelMediaId" name="sequelMediaId" defaultValue={""}>
            <option value="">Nenhum</option>
          </select>
        </div>
      </fieldset>

      <fieldset>
        <legend>Franquia</legend>

        <div>
          <label htmlFor="mostRecentFranchiseId">Mais Recente</label>
          <select
            id="mostRecentFranchiseId"
            name="mostRecentFranchiseId"
            required
          >
            <option value="" hidden>
              Standard
            </option>
          </select>
        </div>
      </fieldset>
    </>
  );
}
