import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import parser from "html-react-parser";
import RichTextInput from "../components/RichTextInput.jsx";
import { addNote } from "../utils/local-data.js";

export default function NewNotePage() {
  const [title, setTitle] = useState("");
  const [bodyHtml, setBodyHtml] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const safeBody = DOMPurify.sanitize(bodyHtml);
    addNote({ title: title.trim(), body: safeBody });
    navigate("/");
  };

  return (
    <>
      <div className="page-header">
        <h1>Catatan Baru</h1>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="label">Judul</label>
        <input
          className="input"
          type="text"
          placeholder="Judul catatan"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label className="label">Isi</label>
        <RichTextInput
          value={bodyHtml}
          onChange={setBodyHtml}
          placeholder="Sebenarnya saya adalah ...."
        />

        <div className="actions">
          <button type="submit" className="btn primary">
            Simpan
          </button>
        </div>
      </form>

      {bodyHtml ? (
        <>
          <h3>Preview</h3>
          <div className="note-preview">
            {parser(DOMPurify.sanitize(bodyHtml))}
          </div>
        </>
      ) : null}
    </>
  );
}
