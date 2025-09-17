import React from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import NoteList from "../components/NoteList.jsx";
import { getArchivedNotes } from "../utils/local-data.js";

export default function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";

  const all = getArchivedNotes();
  const notes = q
    ? all.filter((n) => n.title.toLowerCase().includes(q.toLowerCase()))
    : all;

  const handleChange = (value) => {
    if (value) setSearchParams({ q: value });
    else setSearchParams({});
  };

  return (
    <>
      <div className="page-header">
        <h1>Arsip</h1>
        <SearchBar
          value={q}
          onChange={handleChange}
          placeholder="Cari judul di arsip..."
        />
      </div>
      <NoteList notes={notes} emptyText="Arsip kosong" />
    </>
  );
}
