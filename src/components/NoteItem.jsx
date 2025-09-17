import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/format.js";

export default function NoteItem({ id, title, body, createdAt }) {
  // Untuk preview list, tampilkan ringkasan (strip HTML jika ada)
  const plainBody =
    typeof body === "string" ? body.replace(/<[^>]*>/g, "") : "";

  return (
    <article className="note-card">
      <header className="note-card__header">
        <h3 className="note-title">
          <Link to={`/notes/${id}`}>{title}</Link>
        </h3>
        <time className="note-date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
      </header>
      <p className="note-excerpt">
        {plainBody.slice(0, 160)}
        {plainBody.length > 160 ? "…" : ""}
      </p>
      <footer className="note-card__footer">
        <Link to={`/notes/${id}`} className="btn small">
          Lihat Detail
        </Link>
      </footer>
    </article>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string,
  createdAt: PropTypes.string.isRequired,
};
