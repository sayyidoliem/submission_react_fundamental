import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import DOMPurify from "dompurify";
import "./RichTextInput.css";

export default function RichTextInput({ value, onChange, placeholder }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sanitized = DOMPurify.sanitize(value || "");
    if (el.innerHTML !== sanitized) {
      el.innerHTML = sanitized;
    }
  }, [value]);

  const handleInput = (e) => {
    const html = e.currentTarget.innerHTML;
    const clean = DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
    if (clean !== value) onChange?.(clean);
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData(
      "text/plain"
    );
    document.execCommand("insertText", false, text);
  };

  return (
    <div
      ref={ref}
      className="rt-input"
      contentEditable
      role="textbox"
      aria-multiline="true"
      data-placeholder={placeholder}
      onInput={handleInput}
      onPaste={handlePaste}
      suppressContentEditableWarning
    />
  );
}

RichTextInput.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
};

RichTextInput.defaultProps = {
  value: "",
  placeholder: "Sebenarnya saya adalah ....",
};
