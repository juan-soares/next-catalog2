export function BaseMediaFormFields() {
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
          <textarea id="synopsis" required />
        </div>
      </fieldset>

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
      </fieldset>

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
          <textarea id="synopsis" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Atributos</legend>

        <div>
          <label>Idiomas</label>

          <div>
            <input id="1" type="checkbox" name="languageId" value="1" />
            <label htmlFor="1">1</label>
          </div>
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
              Selecione...
            </option>
          </select>
        </div>
      </fieldset>
    </>
  );
}
