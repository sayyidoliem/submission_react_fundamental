import React from "react";
import PropTypes from "prop-types";

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      className="search-input"
      type="search"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Cari catatan"
    />
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

SearchBar.defaultProps = {
  placeholder: "Cari judul...",
};
