import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          Catatan Pribadi
        </Link>
        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Aktif
          </NavLink>
          <NavLink
            to="/archive"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Arsip
          </NavLink>
          <NavLink
            to="/notes/new"
            className={({ isActive }) => (isActive ? "btn primary" : "btn")}
          >
            + Catatan
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
