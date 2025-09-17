import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import parser from "html-react-parser";
import { formatDate, wrapIfPlain } from "../utils/format.js";
import {
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from "../utils/local-data.js";

export default function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = getNote(id);

  if (!note) {
    return <p>Catatan tidak ditemukan.</p>;
  }

  const handleDelete = () => {
    deleteNote(id);
    navigate("/");
  };

  const handleToggleArchive = () => {
    if (note.archived) {
      unarchiveNote(id);
      navigate("/archive");
    } else {
      archiveNote(id);
      navigate("/");
    }
  };

  const safeBodyHtml = DOMPurify.sanitize(wrapIfPlain(note.body));

  return (
    <article className="note-detail">
      <header className="note-detail__header">
        <h1>{note.title}</h1>
        <time className="note-date" dateTime={note.createdAt}>
          {formatDate(note.createdAt)}
        </time>
      </header>

      <section className="note-body">{parser(safeBodyHtml)}</section>

      <div className="actions">
        <button onClick={handleToggleArchive} className="btn">
          {note.archived ? "Batal Arsip" : "Arsipkan"}
        </button>
        <button onClick={handleDelete} className="btn danger">
          Hapus
        </button>
      </div>
    </article>
  );
}
