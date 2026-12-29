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

        <div>
          <label htmlFor="trailer">Trailer</label>
          <input type="file" id="trailer" name="trailer" accept="video/mp4" />
        </div>
      </fieldset>

      <fieldset>
        <legend>Status</legend>

        <div>
          <label>Adquirido</label>

          <label>
            <input type="radio" name="acquired" value="false" defaultChecked />
            Não
          </label>

          <label>
            <input type="radio" name="acquired" value="true" />
            Sim
          </label>
        </div>

        <div>
          <label>Consumido</label>

          <label>
            <input type="radio" name="consumed" value="false" defaultChecked />
            Não
          </label>

          <label>
            <input type="radio" name="consumed" value="true" />
            Sim
          </label>
        </div>
      </fieldset>
    </div>
  );
}
