/** Capitalize the first letter of a string. */
export function capitalize(text) {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** Collapse runs of whitespace into a single space and trim the ends. */
export function squish(text) {
  return String(text).replace(/\s+/g, " ").trim();
}

/** Cut text to at most max characters, ending a cut string with "…". */
export function truncate(text, max) {
  if (text.length <= max) return text;
  if (max <= 0) return "";
  return text.slice(0, max - 1) + "…";
}
