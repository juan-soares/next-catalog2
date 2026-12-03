export function MediaFilesFormFields() {
  return (
    <fieldset>
      <legend>Arquivos:</legend>

      <div>
        <label htmlFor="cover">Capa:</label>
        <input type="file" id="cover" name="cover" accept="image/*" required />
      </div>

      <div>
        <label htmlFor="trailer">Trailer:</label>
        <input
          type="file"
          id="trailer"
          name="trailer"
          accept="video/*"
          required
        />
      </div>

      <div>
        <label htmlFor="gallery">Galeria:</label>
        <input
          type="file"
          id="gallery"
          name="gallery"
          accept="image/*"
          multiple
        />
      </div>

      <div>
        <label htmlFor="gallery">Arquivos:</label>
        <label>Titulo</label>
        <input type="text" name="" required />
        <input type="file" name="" required />
      </div>
    </fieldset>
  );
}
