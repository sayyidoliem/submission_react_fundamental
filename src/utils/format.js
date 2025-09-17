export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/**
 * Jika body awal masih plain text (dari initial data),
 * bungkus menjadi paragraf agar konsisten dengan renderer HTML.
 */
export function wrapIfPlain(body) {
  if (!body) return "";
  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(body);
  return looksLikeHtml ? body : `<p>${escapeHtml(body)}</p>`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
