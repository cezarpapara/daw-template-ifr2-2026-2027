import { useState } from 'react';

export default function WorksheetForm({ worksheet, onSubmit, onCancel }) {
  const [title, setTitle] = useState(worksheet?.title ?? '');
  const [grade, setGrade] = useState(worksheet?.grade ?? 5);
  const [chapter, setChapter] = useState(worksheet?.chapter ?? '');
  const [description, setDescription] = useState(worksheet?.description ?? '');
  const [pdfUrl, setPdfUrl] = useState(worksheet?.pdfUrl ?? '');

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      title: title.trim(),
      grade: Number(grade),
      chapter: chapter.trim(),
      description: description.trim() || null,
      pdfUrl: pdfUrl.trim() || null,
    });
  }

  return (
    <form className="worksheet-form" onSubmit={handleSubmit}>
      <h2>{worksheet ? 'Modifică fișa' : 'Adaugă o fișă'}</h2>

      <label>
        Titlu
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={255}
        />
      </label>

      <label>
        Clasa
        <select
          value={grade}
          onChange={(e) => setGrade(Number(e.target.value))}
        >
          <option value={5}>Clasa a V-a</option>
          <option value={6}>Clasa a VI-a</option>
          <option value={7}>Clasa a VII-a</option>
          <option value={8}>Clasa a VIII-a</option>
        </select>
      </label>

      <label>
        Capitol
        <input
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
          required
          maxLength={150}
        />
      </label>

      <label>
        Descriere
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <label>
        Link către PDF
        <input
          type="url"
          value={pdfUrl}
          onChange={(e) => setPdfUrl(e.target.value)}
          maxLength={500}
        />
      </label>

      <button type="submit">Salvează fișa</button>
      <button type="button" onClick={onCancel}>Anulează</button>
    </form>
  );
}