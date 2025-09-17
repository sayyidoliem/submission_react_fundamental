import React from "react";
import PropTypes from "prop-types";
import NoteItem from "./NoteItem.jsx";
import EmptyState from "./EmptyState.jsx";

export default function NoteList({ notes, emptyText }) {
  if (!notes || notes.length === 0) {
    return <EmptyState title={emptyText} />;
  }
  return (
    <div className="grid">
      {notes.map((note) => (
        <NoteItem key={note.id} {...note} />
      ))}
    </div>
  );
}

NoteList.propTypes = {
  notes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      body: PropTypes.string,
      createdAt: PropTypes.string,
      archived: PropTypes.bool,
    })
  ),
  emptyText: PropTypes.string,
};

NoteList.defaultProps = {
  notes: [],
  emptyText: "Tidak ada catatan",
};
