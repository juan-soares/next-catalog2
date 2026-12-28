export function MediaBaseFields() {
  return (
    <div>
      <fieldset>
        <legend>Informações Gerais</legend>

        <div>
          <label htmlFor="title">Título</label>
          <input type="text" id="title" name="title" required />
        </div>

        <div>
          <label htmlFor="translatedTitle">Título Traduzido</label>
          <input type="text" id="translatedTitle" name="translatedTitle" />
        </div>

        <div>
          <label htmlFor="releaseDate">Lançamento</label>
          <input type="date" id="releaseDate" name="releaseDate" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Recursos</legend>

        <div>
          <label htmlFor="cover">Capa</label>
          <input
            type="file"
            id="cover"
            name="cover"
            accept="image/jpeg"
            required
          />
        </div>
      </fieldset>
    </div>
  );
}
