const ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

export const qs = (selector, root = document) => root.querySelector(selector);

export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export const esc = (value) =>
  String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

export const safeUrl = (value) => {
  const trimmed = String(value || "").trim();
  return /^(javascript|vbscript):/i.test(trimmed) ? "" : trimmed;
};

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const pad = (number, size = 2) => String(number).padStart(size, "0");

export const stars = (count) => "★".repeat(clamp(Math.round(count) || 0, 0, 5));
